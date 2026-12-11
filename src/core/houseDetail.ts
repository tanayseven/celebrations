import {Application, Container, Graphics, Sprite, Texture} from "pixi.js"
import {quality} from "./app"
import type {Background} from "./background"
import type {Lighting} from "./lighting"

// The houses are drawn once at load, as big as a texture can be, which close up is still
// far fewer pixels than the screen has, so they'd blur. Close up, the part of each house
// on screen is drawn again from its SVG, sharp, in tiles, as a map is, and laid over it,
// lit by the night as the house is. The tiles are drawn a few at a time, a frame at a
// time, so the camera never stutters, and shown together once all those on screen are
// ready. They're kept for a while, so panning about where they've been drawn already
// draws nothing again

// How long the view has to stay still before tiles are drawn for it, in ms
const settleAfter = 120
// Drawn again only when the house as loaded would be stretched by more than this
const blurAbove = 1.15
// How far round the view tiles are drawn, as a share of the view's size, so a little
// panning doesn't show the house as loaded at the edges
const around = 0.15
// Each tile's width and height, in pixels
const tilePixels = 512
// How long a frame spends drawing tiles, in ms, though it always draws one
const frameBudget = 4
// The most tiles kept, each taking a little over a megabyte of graphics memory, fewer
// on phones and tablets, which have less
const mostTiles = quality.maxTextureWidth < 4096 ? 28 : 56

type Tile = {house: number, level: number, column: number, row: number, lit: Texture, shortfall: Texture, used: number}
type Wanted = {key: string, house: number, level: number, column: number, row: number}

// Each house's SVG, loaded once, to draw any part of at any size
const drawings = new Map<string, Promise<HTMLImageElement>>()
const drawingOf = (url: string) => {
  let drawing = drawings.get(url)
  if (!drawing) {
    const image = new Image()
    image.src = url
    drawing = image.decode().then(() => image)
    drawing.catch(() => drawings.delete(url))
    drawings.set(url, drawing)
  }
  return drawing
}

// Drawn this many pixels to a unit of the house's drawing, in steps of half again, so
// zooming a little doesn't draw it all again, and never less sharp than the screen
const levelFor = (wanted: number) => Math.SQRT2 ** Math.ceil(Math.log2(wanted) * 2)

const createHouseDetail = (app: Application, background: Background, lighting: Lighting) => {
  const tiles = new Map<string, Tile>()
  // What's shown over each house: its tiles, lit, and their left over brightness, and
  // where they are, under which the house as loaded is hidden
  const shown = background.houses.map((house, idx) => {
    const lit = new Container()
    lit.eventMode = "none"
    const parent = house.sprite.parent!
    parent.addChildAt(lit, parent.getChildIndex(house.sprite) + 1)
    const shortfall = new Container()
    shortfall.eventMode = "none"
    const base = lighting.houseShortfalls[idx]
    base.parent!.addChildAt(shortfall, base.parent!.getChildIndex(base) + 1)
    return {lit, shortfall, cover: undefined as Graphics | undefined}
  })

  // Where a tile goes in the scene, and how big it is there
  const placeOf = ({house, level, column, row}: Omit<Wanted, "key">) => {
    const {left, top, scale} = background.houses[house]
    const size = tilePixels / level * scale
    return {x: left + column * size, y: top + row * size, size, scale: scale / level}
  }

  const draw = async (want: Wanted): Promise<Tile> => {
    const house = background.houses[want.house]
    const image = await drawingOf(house.url)
    // The SVG's own pixels to a unit of the house's drawing
    const own = image.naturalWidth / (house.width / house.scale)
    const across = tilePixels / want.level
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = tilePixels
    canvas.getContext("2d")!.drawImage(image,
      want.column * across * own, want.row * across * own, across * own, across * own,
      0, 0, tilePixels, tilePixels)
    const drawn = Texture.from(canvas)
    const {lit, shortfall} = lighting.litByNight(drawn)
    drawn.destroy(true)
    return {...want, lit, shortfall, used: performance.now()}
  }

  // Shows these tiles over their houses, and no others
  let showing = ""
  const show = (wanted: Wanted[]) => {
    const now = performance.now()
    const keys = wanted.map(({key}) => key).join()
    if (keys === showing) {
      wanted.forEach(({key}) => tiles.get(key)!.used = now)
      return
    }
    showing = keys
    shown.forEach(({lit, shortfall, cover}, idx) => {
      lit.removeChildren().forEach(sprite => sprite.destroy())
      shortfall.removeChildren().forEach(sprite => sprite.destroy())
      cover?.destroy()
      shown[idx].cover = undefined
      const house = background.houses[idx]
      house.sprite.mask = null
      const mine = wanted.filter(want => want.house === idx)
      // What's added over the house for its lit windows can't be hidden only in part, as
      // it's already masked by whoever stands in front, so it's hidden whole, as the
      // tiles have their own
      lighting.houseShortfalls[idx].visible = mine.length === 0
      if (mine.length === 0) {
        return
      }
      const covering = new Graphics()
      mine.forEach(want => {
        const tile = tiles.get(want.key)!
        tile.used = now
        const {x, y, size, scale} = placeOf(want)
        ;[[lit, tile.lit], [shortfall, tile.shortfall]].forEach(([layer, texture]) => {
          const sprite = new Sprite(texture as Texture)
          sprite.position.set(x, y)
          sprite.scale.set(scale)
          sprite.blendMode = layer === shortfall ? "add" : "normal"
          ;(layer as Container).addChild(sprite)
        })
        covering.rect(x, y, size, size)
      })
      covering.fill(0xffffff)
      house.sprite.parent!.addChild(covering)
      // The house as loaded hidden under its tiles, so its blurred edges don't show
      house.sprite.setMask({mask: covering, inverse: true})
      shown[idx].cover = covering
    })
    // The tiles not shown let go of, oldest first, beyond as many as are kept
    const kept = new Set(wanted.map(({key}) => key))
    const spare = [...tiles.values()].filter(tile => !kept.has(keyOf(tile))).sort((a, b) => a.used - b.used)
    for (let excess = tiles.size - mostTiles; excess > 0 && spare.length; excess--) {
      const tile = spare.shift()!
      tiles.delete(keyOf(tile))
      tile.lit.destroy(true)
      tile.shortfall.destroy(true)
    }
  }

  const keyOf = ({house, level, column, row}: Omit<Wanted, "key">) => `${house}/${level}/${column}/${row}`

  // The tiles the view wants now, over every house that would blur in it
  const wantedNow = () => {
    // Pixels on screen to a scene unit
    const onScreen = background.scale() * app.renderer.resolution
    const {view} = background
    const aroundX = (view.right - view.left) * around
    const aroundY = (view.bottom - view.top) * around
    const wanted: Wanted[] = []
    background.houses.forEach((house, idx) => {
      const sharp = onScreen * house.scale
      if (sharp < house.sprite.texture.source.resolution * blurAbove) {
        return
      }
      const level = levelFor(sharp)
      const size = tilePixels / level * house.scale
      const left = Math.max(house.left, view.left - aroundX)
      const right = Math.min(house.left + house.width, view.right + aroundX)
      const top = Math.max(house.top, view.top - aroundY)
      const bottom = Math.min(house.top + house.height, view.bottom + aroundY)
      for (let column = Math.floor((left - house.left) / size); column * size < right - house.left; column++) {
        for (let row = Math.floor((top - house.top) / size); row * size < bottom - house.top; row++) {
          const want = {house: idx, level, column, row}
          wanted.push({...want, key: keyOf(want)})
        }
      }
    })
    return wanted
  }

  // The tiles being drawn for the view now, if any are still to be
  let job: {wanted: Wanted[], missing: Wanted[]} | undefined
  let drawing = false
  const work = async () => {
    if (!job || drawing) {
      return
    }
    drawing = true
    const current = job
    const until = performance.now() + frameBudget
    try {
      do {
        const want = current.missing.shift()
        if (!want) {
          break
        }
        if (!tiles.has(want.key)) {
          tiles.set(want.key, await draw(want))
        }
      } while (performance.now() < until && job === current)
      if (job === current && current.missing.length === 0) {
        job = undefined
        show(current.wanted)
      }
    } catch (error) {
      // The houses as loaded are still there, only blurred
      console.error("Couldn't draw the houses close up", error)
      job = undefined
    } finally {
      drawing = false
    }
  }

  let version = background.viewVersion()
  let movedAt = performance.now()
  let wantedFor = -1
  app.ticker.add(() => {
    const now = performance.now()
    if (background.viewVersion() !== version) {
      version = background.viewVersion()
      movedAt = now
    } else if (wantedFor !== version && now - movedAt >= settleAfter) {
      wantedFor = version
      const wanted = wantedNow()
      const missing = wanted.filter(({key}) => !tiles.has(key))
      if (missing.length === 0) {
        job = undefined
        show(wanted)
      } else {
        job = {wanted, missing}
      }
    }
    void work()
  })
}

export {createHouseDetail}
