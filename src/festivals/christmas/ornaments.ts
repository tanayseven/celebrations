import {Application, Container, Graphics, PointData, Sprite} from "pixi.js"
import type {Background} from "../../core/background"
import type {Light, Lighting} from "../../core/lighting"
import {LL} from "../../core/locale"
import {happen} from "../../core/happenings"
import {report} from "../../core/progress"
import {createDragBar, Movable, Piece, pieceSprite, standIn, standing} from "./dragBar"

const treeUrl = "sprites/christmas/tree.svg"
const starUrl = "sprites/christmas/star.svg"
const baubleUrl = "sprites/christmas/bauble.svg"
const giftUrl = "sprites/christmas/gift.svg"
const treeLightsUrl = "sprites/christmas/decor/tree-lights.svg"
// Every texture the decorations need, to be loaded before they're made
const ornamentAssets = [treeUrl, starUrl, baubleUrl, giftUrl, treeLightsUrl]

// The tree's drawing (public/sprites/christmas/tree.svg) is 200 by 300: its branches
// come to a point at (100, 8) and spread to 90 either side at 256, standing on its
// bottom edge. It stands a little taller than the door
const treeDrawing = {width: 200, height: 300, apex: 8, base: 256, halfBase: 90}
const treeHeight = 130
const treeScale = treeHeight / treeDrawing.height
const fromTree = (x: number, y: number) => ({x: (x - treeDrawing.width / 2) * treeScale, y: (y - treeDrawing.height) * treeScale})
const treeTop = fromTree(100, treeDrawing.apex)
// Baubles hang on no more than so many to a tree, and only this far in from the
// branches' tips
const mostBaubles = 30
const baubleInset = 0.82
const baubleColours = [0xe53935, 0xffc93c, 0x2e6fe0]
// A tree's lights, once they're put on it: so many bulbs, in these colours, twinkling,
// glowing this big, and the warm light they and the star cast round it
const bulbCount = 22
const bulbColours = [0xffd23f, 0xff5f5f, 0x6fb7ff, 0x7dff9a, 0xffffff]
const bulbRadius = 1.6
const treeGlow = {colour: 0xffc070, radius: 110, strength: 0.55}
const starGlow = {colour: 0xffe08a, radius: 60, strength: 0.6}

type Bulb = {dot: Graphics, phase: number, rate: number}
type Tree = {
  at: PointData
  sprite: Sprite
  shape: Graphics
  bulbs: Bulb[]
  light?: Light
  star?: Sprite
  starLight?: Light
  baubles: Sprite[]
  // Its lights and the star are put on it, so they move with it
  parts: Container[]
}
type Gift = {sprite: Sprite, shape: Graphics}

// A source of random numbers from a seed, the same every time for the same seed
const seeded = (seed: number) => {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 2 ** 32
  }
}

// The Christmas tree and its decorations: a tree to drag onto the porch, bare, a star to
// drag onto the top of it, baubles to hang on it where they're let go, a string of lights
// to light it up with, and presents to put round it. The tree and the presents can be
// picked up again and moved, the tree with everything on it, or dragged back onto the
// bar to take them away
const createOrnaments = (app: Application, background: Background, lighting: Lighting) => {
  // The bulbs and the star shine through the night
  const glowLayer = new Container()
  glowLayer.zIndex = lighting.aboveNight
  glowLayer.eventMode = "none"
  background.decorations.addChild(glowLayer)
  const trees: Tree[] = []
  const gifts: Gift[] = []
  const treeOf = new Map<Movable, Tree>()
  const giftOf = new Map<Movable, Gift>()

  // The tree a point's on, among its branches, on the player's porch or anyone's
  const treeAt = (at: PointData, homeOnly = true) => trees.find(tree => {
    if ((homeOnly && !background.isOnHomePorch(tree.at)) || !tree.sprite.visible) {
      return false
    }
    const local = {x: at.x - tree.at.x, y: at.y - tree.at.y}
    const base = fromTree(100, treeDrawing.base).y
    const share = (local.y - treeTop.y) / (base - treeTop.y)
    return share >= 0 && share <= 1 && Math.abs(local.x) <= share * treeDrawing.halfBase * treeScale * baubleInset
  })
  const starAt = (tree: Tree) => ({x: tree.at.x + treeTop.x, y: tree.at.y + treeTop.y})

  const tips = LL.christmas
  const treePiece: Piece = {
    url: treeUrl, size: treeDrawing, anchor: {x: 0.5, y: 1}, height: treeHeight,
    name: () => tips.tree(), hint: () => tips.treeHint(),
    target: (at, moving) => background.isOnHomePorch(at) ? {
      at,
      put: () => {
        const tree = moving && treeOf.get(moving)
        if (tree) {
          moveTree(tree, at)
        } else {
          putTree(at)
          report("treePlaced")
          happen("decorated", {x: at.x, y: at.y - treeHeight * 0.55})
        }
      },
    } : undefined,
  }
  const starPiece: Piece = {
    url: starUrl, size: {width: 100, height: 100}, anchor: {x: 0.5, y: 0.5}, height: 18,
    name: () => tips.star(), hint: () => tips.starHint(),
    target: at => {
      const tree = treeAt(at)
      return tree && !tree.star ? {at: starAt(tree), put: () => {
        putStar(tree)
        report("ornamentHung")
        happen("decorated", starAt(tree))
      }} : undefined
    },
  }
  const baublePiece = (tint: number): Piece => ({
    url: baubleUrl, size: {width: 60, height: 72}, anchor: {x: 0.5, y: 0.08}, height: 8, tint,
    name: () => tips.bauble(), hint: () => tips.baubleHint(),
    target: at => {
      const tree = treeAt(at)
      return tree && tree.baubles.length < mostBaubles ? {at, put: () => {
        putBauble(tree, at, tint)
        report("ornamentHung")
        happen("decorated", at)
      }} : undefined
    },
  })
  const lightsPiece: Piece = {
    url: treeLightsUrl, size: {width: 120, height: 120}, anchor: {x: 0.5, y: 0.5}, height: 30,
    name: () => tips.treeLights(), hint: () => tips.treeLightsHint(),
    target: at => {
      const tree = treeAt(at)
      return tree && tree.bulbs.length === 0 ? {at, put: () => {
        lightUp(tree, Math.random)
        report("ornamentHung")
        happen("decorated", {x: tree.at.x, y: tree.at.y - treeHeight * 0.55})
      }} : undefined
    },
  }
  const giftPiece: Piece = {
    url: giftUrl, size: {width: 100, height: 100}, anchor: {x: 0.5, y: 1}, height: 20,
    name: () => tips.gift(), hint: () => tips.giftHint(),
    target: (at, moving) => background.isOnHomePorch(at) ? {
      at,
      put: () => {
        const gift = moving && giftOf.get(moving)
        if (gift) {
          gift.sprite.position.copyFrom(at)
          gift.sprite.zIndex = at.y
          gift.shape.position.copyFrom(at)
          showGift(gift, true)
        } else {
          putGift(at, true)
          happen("decorated", at)
        }
      },
    } : undefined,
  }
  const bar = createDragBar(app, background, [treePiece, starPiece, ...baubleColours.map(baublePiece), lightsPiece, giftPiece])

  const putTree = (at: PointData, ownable = true) => {
    const sprite = pieceSprite(treePiece)
    sprite.position.copyFrom(at)
    sprite.zIndex = at.y
    background.decorations.addChild(sprite)
    const tree: Tree = {at: {x: at.x, y: at.y}, sprite, shape: standIn(app, lighting, treePiece, at), bulbs: [], baubles: [], parts: []}
    trees.push(tree)
    if (ownable) {
      const movable: Movable = {
        display: sprite, piece: treePiece,
        lift: () => showTree(tree, false),
        drop: () => showTree(tree, true),
        remove: () => {
          removeTree(tree)
          bar.removeMovable(movable)
          treeOf.delete(movable)
        },
      }
      treeOf.set(movable, tree)
      bar.addMovable(movable)
    }
    return tree
  }
  // Its lights and star shine where it stands, when it's shown
  const shine = (tree: Tree) => {
    tree.light?.shine({x: tree.at.x, y: tree.at.y + treeTop.y * 0.45}, treeGlow.radius, treeGlow.strength)
    tree.starLight?.shine(starAt(tree), starGlow.radius, starGlow.strength)
  }
  const showTree = (tree: Tree, shown: boolean) => {
    ;[tree.sprite, tree.shape, ...tree.baubles, ...tree.parts].forEach(part => part.visible = shown)
    if (shown) {
      shine(tree)
    } else {
      tree.light?.off()
      tree.starLight?.off()
    }
  }
  const moveTree = (tree: Tree, to: PointData) => {
    const dx = to.x - tree.at.x
    const dy = to.y - tree.at.y
    tree.at = {x: to.x, y: to.y}
    ;[tree.sprite, tree.shape, ...tree.baubles, ...tree.parts].forEach(part => part.position.set(part.x + dx, part.y + dy))
    tree.sprite.zIndex = to.y
    tree.baubles.forEach(bauble => bauble.zIndex = to.y + 0.1)
    showTree(tree, true)
  }
  const removeTree = (tree: Tree) => {
    trees.splice(trees.indexOf(tree), 1)
    tree.light?.destroy()
    tree.starLight?.destroy()
    ;[tree.sprite, tree.shape, ...tree.baubles, ...tree.parts].forEach(part => part.destroy())
  }
  const putStar = (tree: Tree) => {
    const star = pieceSprite(starPiece)
    star.position.copyFrom(starAt(tree))
    star.eventMode = "none"
    glowLayer.addChild(star)
    tree.star = star
    tree.parts.push(star)
    tree.starLight = lighting.addLight(starGlow.colour)
    shine(tree)
  }
  const putBauble = (tree: Tree, at: PointData, tint: number) => {
    const bauble = pieceSprite(baublePiece(tint))
    bauble.position.copyFrom(at)
    bauble.eventMode = "none"
    // On the tree, in front of its branches
    bauble.zIndex = tree.at.y + 0.1
    background.decorations.addChild(bauble)
    tree.baubles.push(bauble)
  }
  // Its lights, put on it: bulbs scattered over its branches, more lower down where it's
  // wider, twinkling, and the warm light they cast round it
  const lightUp = (tree: Tree, random: () => number) => {
    for (let k = 0; k < bulbCount; k++) {
      const share = Math.sqrt(0.08 + random() * 0.92)
      const y = treeDrawing.apex + share * (treeDrawing.base - treeDrawing.apex)
      const x = 100 + (random() * 2 - 1) * share * treeDrawing.halfBase * 0.85
      const spot = fromTree(x, y)
      const colour = bulbColours[Math.floor(random() * bulbColours.length)]
      const dot = new Graphics().circle(0, 0, bulbRadius * 2.4).fill({color: colour, alpha: 0.25}).circle(0, 0, bulbRadius).fill(colour)
      dot.position.set(tree.at.x + spot.x, tree.at.y + spot.y)
      glowLayer.addChild(dot)
      tree.bulbs.push({dot, phase: random() * Math.PI * 2, rate: 1.5 + random() * 2.5})
      tree.parts.push(dot)
    }
    tree.light = lighting.addLight(treeGlow.colour)
    shine(tree)
  }
  const showGift = (gift: Gift, shown: boolean) => {
    gift.sprite.visible = shown
    gift.shape.visible = shown
  }
  const putGift = (at: PointData, ownable: boolean) => {
    const sprite = pieceSprite(giftPiece)
    sprite.position.copyFrom(at)
    sprite.zIndex = at.y
    background.decorations.addChild(sprite)
    const gift: Gift = {sprite, shape: standIn(app, lighting, giftPiece, at)}
    gifts.push(gift)
    if (ownable) {
      const movable: Movable = {
        display: sprite, piece: giftPiece,
        lift: () => showGift(gift, false),
        drop: () => showGift(gift, true),
        remove: () => {
          gifts.splice(gifts.indexOf(gift), 1)
          sprite.destroy()
          gift.shape.destroy()
          bar.removeMovable(movable)
          giftOf.delete(movable)
        },
      }
      giftOf.set(movable, gift)
      bar.addMovable(movable)
    }
  }

  // The bulbs twinkle, each at its own pace
  let elapsed = 0
  const twinkle = () => {
    elapsed += app.ticker.deltaMS / 1000
    trees.forEach(({bulbs}) => bulbs.forEach(({dot, phase, rate}) => {
      dot.alpha = 0.55 + 0.45 * Math.sin(elapsed * rate + phase)
    }))
  }
  app.ticker.add(twinkle)

  return {
    ...bar,
    // Every tree and present that's shown, the neighbours' too, for the people on the
    // porches to walk round and admire
    standingAt: () => [...trees.map(tree => tree.sprite), ...gifts.map(gift => gift.sprite)]
      .filter(sprite => sprite.visible).map(standing),
    // Puts a decorated tree on a neighbour's porch, at a point, lit, with a star and
    // baubles and a present or two under it, made up by a seed, the same every time
    putFixed(at: PointData, seed: number) {
      const random = seeded(seed)
      const tree = putTree(at, false)
      lightUp(tree, random)
      putStar(tree)
      const base = fromTree(100, treeDrawing.base).y
      for (let k = 0; k < 9; k++) {
        const share = 0.25 + random() * 0.7
        const y = treeTop.y + share * (base - treeTop.y)
        const x = (random() * 2 - 1) * share * treeDrawing.halfBase * treeScale * 0.7
        putBauble(tree, {x: at.x + x, y: at.y + y}, baubleColours[Math.floor(random() * 3)])
      }
      const gifts = 1 + Math.floor(random() * 2)
      for (let k = 0; k < gifts; k++) {
        putGift({x: at.x + (k === 0 ? -1 : 1) * (treeHeight * 0.35 + random() * 8), y: at.y + 2 + random() * 6}, false)
      }
    },
    destroy() {
      app.ticker.remove(twinkle)
      trees.forEach(({light, starLight}) => {
        light?.destroy()
        starLight?.destroy()
      })
      glowLayer.destroy({children: true})
      bar.destroy()
    },
  }
}

export {createOrnaments, ornamentAssets}
