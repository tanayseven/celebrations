import {Application, Assets, Container, FederatedPointerEvent, Graphics, Point, PointData, Rectangle, Sprite, Texture} from "pixi.js"
import type {Background} from "../../core/background"
import {createHud, Item} from "../../core/hud"
import type {Light, Lighting} from "../../core/lighting"
import {LL} from "../../core/locale"
import {setOutline} from "../../core/outline"
import {report} from "../../core/progress"
import {addTooltip} from "../../core/tooltip"

const treeUrl = "sprites/christmas/tree.svg"
const starUrl = "sprites/christmas/star.svg"
const baubleUrl = "sprites/christmas/bauble.svg"
const giftUrl = "sprites/christmas/gift.svg"
// Every texture the decorations need, to be loaded before they're made
const ornamentAssets = [treeUrl, starUrl, baubleUrl, giftUrl]

// What's on the bar, in order: a tree for the porch, a star for the top of a tree,
// baubles in three colours to hang on one, and a present to put under it
type Choice = {kind: "tree" | "star" | "bauble" | "gift", colour?: number}
const choices: Choice[] = [
  {kind: "tree"},
  {kind: "star"},
  {kind: "bauble", colour: 0xe53935},
  {kind: "bauble", colour: 0xffc93c},
  {kind: "bauble", colour: 0x2e6fe0},
  {kind: "gift"},
]
const urlOf = {tree: treeUrl, star: starUrl, bauble: baubleUrl, gift: giftUrl}

// How tall each stands, in scene units: a tree a little taller than the door, and the
// rest to suit it
const heightOf = {tree: 130, star: 18, bauble: 8, gift: 20}
// The tree's drawing (public/sprites/christmas/tree.svg) is 200 by 300: its branches
// come to a point at (100, 8) and spread to 90 either side at 256, standing on its
// bottom edge
const treeDrawing = {width: 200, height: 300, apex: 8, base: 256, halfBase: 90}
const treeScale = heightOf.tree / treeDrawing.height
const fromTree = (x: number, y: number) => ({x: (x - treeDrawing.width / 2) * treeScale, y: (y - treeDrawing.height) * treeScale})
const treeTop = fromTree(100, treeDrawing.apex)
// Baubles hang on no more than so many to a tree, and only this far in from the
// branches' tips
const mostBaubles = 30
const baubleInset = 0.82
// The tree's lights: so many bulbs, in these colours, twinkling, glowing this big, and
// the warm light they and the star cast round it
const bulbCount = 22
const bulbColours = [0xffd23f, 0xff5f5f, 0x6fb7ff, 0x7dff9a, 0xffffff]
const bulbRadius = 1.6
const treeGlow = {colour: 0xffc070, radius: 110, strength: 0.55}
const starGlow = {colour: 0xffe08a, radius: 60, strength: 0.6}
// The faint copy shown where a press would put something
const ghostAlpha = 0.55
const highlightColour = 0xffd23f

type Tree = {
  sprite: Sprite
  at: PointData
  bulbs: {dot: Graphics, phase: number, rate: number}[]
  light: Light
  star?: Sprite
  starLight?: Light
  baubles: Sprite[]
}

// A source of random numbers from a seed, the same every time for the same seed
const seeded = (seed: number) => {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 2 ** 32
  }
}

// The Christmas decorations: a tree to put on the porch, lit with twinkling bulbs, a
// star for the top of it, baubles to hang on it and presents to put round it. The bar has
// one of each, and three colours of bauble; with one picked, a press puts it where it's
// let go: a tree or a present on the porch floor, a star on top of the tree pressed, and
// a bauble on the tree where it's pressed
const createOrnaments = (app: Application, background: Background, lighting: Lighting) => {
  const container = new Container()
  const bar = createHud(app)
  container.addChild(bar.container)
  // The bulbs and the star shine through the night
  const glowLayer = new Container()
  glowLayer.zIndex = lighting.aboveNight
  glowLayer.eventMode = "none"
  background.decorations.addChild(glowLayer)

  const tips = LL.christmas
  const nameOf = (choice: Choice) => ({tree: tips.tree, star: tips.star, bauble: tips.bauble, gift: tips.gift})[choice.kind]()
  const hintOf = (choice: Choice) => ({tree: tips.treeHint, star: tips.starHint, bauble: tips.baubleHint, gift: tips.giftHint})[choice.kind]()

  let picked = 0
  const slots = choices.map((choice, idx) => {
    const texture = Assets.get<Texture>(urlOf[choice.kind])
    const item: Item = {url: urlOf[choice.kind], crop: new Rectangle(0, 0, texture.width, texture.height)}
    const slot = bar.addItem(idx, item)
    if (choice.colour !== undefined) {
      const icon = slot.container.children.find(child => child instanceof Sprite)
      if (icon) {
        icon.tint = choice.colour
      }
    }
    slot.container.on("pointertap", () => pick(idx))
    addTooltip(slot.container, () => ({title: nameOf(choice), lines: [hintOf(choice)]}))
    return slot
  })
  const pick = (idx: number) => {
    setOutline(slots[picked].container, "selected", false)
    picked = idx
    bar.drawBoxes(slots[picked].box)
    setOutline(slots[picked].container, "selected", true)
    showGhost()
  }

  const trees: Tree[] = []
  const sprite = (kind: Choice["kind"], colour?: number) => {
    const made = new Sprite(Assets.get<Texture>(urlOf[kind]))
    made.anchor.set(0.5, kind === "star" ? 0.5 : kind === "bauble" ? 0.08 : 1)
    made.scale.set(heightOf[kind] / made.texture.height)
    made.eventMode = "none"
    if (colour !== undefined) {
      made.tint = colour
    }
    return made
  }

  // Its shape, in front of the house, so the house's lit windows and door don't shine
  // through it: a tree's branches and pot, or a present's box. Drawn, as a sprite's
  // shape would be its whole rectangle
  const standInFront = (kind: "tree" | "gift", at: PointData) => {
    const shape = new Graphics()
    if (kind === "tree") {
      // Round the tips of its four tiers, down the right and back up the left
      const points = [
        [100, 8], [140, 74], [122, 74], [156, 132], [134, 130], [172, 196], [146, 194], [190, 256],
        [10, 256], [54, 194], [28, 196], [66, 130], [44, 132], [78, 74], [60, 74],
      ].map(([x, y]) => fromTree(x, y))
      const pot = [[68, 258], [132, 258], [124, 300], [76, 300]].map(([x, y]) => fromTree(x, y))
      shape.poly(points.flatMap(({x, y}) => [x, y])).fill(0xffffff).poly(pot.flatMap(({x, y}) => [x, y])).fill(0xffffff)
    } else {
      // The box, 80 of the drawing's 100 across and 68 high, under its bow
      const unit = heightOf.gift / 100
      shape.rect(-45 * unit, -70 * unit, 90 * unit, 70 * unit).fill(0xffffff)
    }
    shape.position.copyFrom(at)
    lighting.inFrontOfHouse.addChild(shape)
  }

  // The tree a point's on, among its branches, on the player's porch or anyone's
  const treeAt = (at: PointData, homeOnly = true) => trees.find(tree => {
    if (homeOnly && !background.isOnHomePorch(tree.at)) {
      return false
    }
    const local = {x: at.x - tree.at.x, y: at.y - tree.at.y}
    const base = fromTree(100, treeDrawing.base).y
    const share = (local.y - treeTop.y) / (base - treeTop.y)
    return share >= 0 && share <= 1 && Math.abs(local.x) <= share * treeDrawing.halfBase * treeScale * baubleInset
  })

  const putTree = (at: PointData, random: () => number) => {
    const tree: Tree = {sprite: sprite("tree"), at: {x: at.x, y: at.y}, bulbs: [], light: lighting.addLight(treeGlow.colour), baubles: []}
    tree.sprite.position.copyFrom(at)
    tree.sprite.zIndex = at.y
    background.decorations.addChild(tree.sprite)
    standInFront("tree", at)
    // Bulbs scattered over its branches, more lower down where it's wider
    for (let k = 0; k < bulbCount; k++) {
      const share = Math.sqrt(0.08 + random() * 0.92)
      const y = treeDrawing.apex + share * (treeDrawing.base - treeDrawing.apex)
      const x = 100 + (random() * 2 - 1) * share * treeDrawing.halfBase * 0.85
      const spot = fromTree(x, y)
      const colour = bulbColours[Math.floor(random() * bulbColours.length)]
      const dot = new Graphics().circle(0, 0, bulbRadius * 2.4).fill({color: colour, alpha: 0.25}).circle(0, 0, bulbRadius).fill(colour)
      dot.position.set(at.x + spot.x, at.y + spot.y)
      glowLayer.addChild(dot)
      tree.bulbs.push({dot, phase: random() * Math.PI * 2, rate: 1.5 + random() * 2.5})
    }
    tree.light.shine({x: at.x, y: at.y + treeTop.y * 0.45}, treeGlow.radius, treeGlow.strength)
    trees.push(tree)
    return tree
  }
  const putStar = (tree: Tree) => {
    const star = sprite("star")
    star.position.set(tree.at.x + treeTop.x, tree.at.y + treeTop.y)
    glowLayer.addChild(star)
    tree.star = star
    tree.starLight = lighting.addLight(starGlow.colour)
    tree.starLight.shine(star.position, starGlow.radius, starGlow.strength)
  }
  const putBauble = (tree: Tree, at: PointData, colour: number) => {
    const bauble = sprite("bauble", colour)
    bauble.position.copyFrom(at)
    // On the tree, in front of its branches
    bauble.zIndex = tree.sprite.zIndex + 0.1
    background.decorations.addChild(bauble)
    tree.baubles.push(bauble)
  }
  const putGift = (at: PointData) => {
    const gift = sprite("gift")
    gift.position.copyFrom(at)
    gift.zIndex = at.y
    background.decorations.addChild(gift)
    standInFront("gift", at)
  }

  // Where what's picked would go for a press at a point, if it can go there: a tree or a
  // present on the player's porch, a star on top of the tree pressed, if it hasn't one,
  // and a bauble where the tree's pressed, if it has room for another
  const placeFor = (at: PointData): {at: PointData, tree?: Tree} | undefined => {
    const {kind} = choices[picked]
    if (kind === "tree" || kind === "gift") {
      return background.isOnHomePorch(at) ? {at} : undefined
    }
    const tree = treeAt(at)
    if (!tree) {
      return undefined
    }
    if (kind === "star") {
      return tree.star ? undefined : {at: {x: tree.at.x + treeTop.x, y: tree.at.y + treeTop.y}, tree}
    }
    return tree.baubles.length < mostBaubles ? {at, tree} : undefined
  }

  // The faint copy of what's picked, shown where it'd go while a press is held
  const ghost = new Container()
  ghost.zIndex = lighting.aboveNight + 1
  ghost.eventMode = "none"
  ghost.visible = false
  background.decorations.addChild(ghost)
  const showGhost = () => {
    ghost.removeChildren().forEach(child => child.destroy())
    const {kind, colour} = choices[picked]
    const made = sprite(kind, colour)
    made.alpha = ghostAlpha
    ghost.addChild(made)
    if (kind === "tree" || kind === "gift") {
      ghost.addChild(new Graphics().ellipse(0, 0, heightOf[kind] * (kind === "tree" ? 0.55 : 0.6), 4).stroke({width: 1, color: highlightColour}))
    }
  }

  let placing: {at: PointData, pointerId: number} | undefined
  const pressHandler = (at: PointData, e: FederatedPointerEvent) => {
    const place = placeFor(at)
    if (!place) {
      return false
    }
    placing = {at, pointerId: e.pointerId}
    ghost.position.copyFrom(place.at)
    ghost.visible = true
    return true
  }
  const toScene = (e: PointerEvent) => {
    const point = new Point()
    app.renderer.events.mapPositionToPoint(point, e.clientX, e.clientY)
    return background.toScene(point)
  }
  const onPointerMove = (e: PointerEvent) => {
    if (placing && e.pointerId === placing.pointerId) {
      placing.at = toScene(e)
      const place = placeFor(placing.at)
      ghost.visible = place !== undefined
      if (place) {
        ghost.position.copyFrom(place.at)
      }
    }
  }
  const onPointerUp = (e: PointerEvent) => {
    const place = placing && e.type === "pointerup" && e.pointerId === placing.pointerId ? placeFor(placing.at) : undefined
    placing = undefined
    ghost.visible = false
    if (!place) {
      return
    }
    const {kind, colour} = choices[picked]
    if (kind === "tree") {
      putTree(place.at, Math.random)
      report("treePlaced")
    } else if (kind === "gift") {
      putGift(place.at)
    } else if (kind === "star" && place.tree) {
      putStar(place.tree)
      report("ornamentHung")
    } else if (kind === "bauble" && place.tree && colour !== undefined) {
      putBauble(place.tree, place.at, colour)
      report("ornamentHung")
    }
  }
  // A second finger put down while one's pressing is the start of a pinch, so nothing's
  // put down
  const onPointerDown = (e: PointerEvent) => {
    if (placing && e.pointerId !== placing.pointerId) {
      placing = undefined
      ghost.visible = false
    }
  }
  window.addEventListener("pointerdown", onPointerDown, true)
  window.addEventListener("pointermove", onPointerMove)
  window.addEventListener("pointerup", onPointerUp)
  window.addEventListener("pointercancel", onPointerUp)

  // The bulbs twinkle, each at its own pace
  let elapsed = 0
  const twinkle = () => {
    elapsed += app.ticker.deltaMS / 1000
    trees.forEach(({bulbs}) => bulbs.forEach(({dot, phase, rate}) => {
      dot.alpha = 0.55 + 0.45 * Math.sin(elapsed * rate + phase)
    }))
  }
  app.ticker.add(twinkle)

  pick(0)

  return {
    container,
    layout: bar.layout,
    firstSlot: () => bar.slotAt(0),
    slotAt: (idx: number) => bar.slotAt(idx),
    pressHandler,
    // Puts a decorated tree on a neighbour's porch, at a point, with a star and baubles
    // and a present or two under it, made up by a seed, the same every time
    putFixed(at: PointData, seed: number) {
      const random = seeded(seed)
      const tree = putTree(at, random)
      putStar(tree)
      const base = fromTree(100, treeDrawing.base).y
      for (let k = 0; k < 9; k++) {
        const share = 0.25 + random() * 0.7
        const y = treeTop.y + share * (base - treeTop.y)
        const x = (random() * 2 - 1) * share * treeDrawing.halfBase * treeScale * 0.7
        const {colour} = choices[2 + Math.floor(random() * 3)]
        putBauble(tree, {x: at.x + x, y: at.y + y}, colour!)
      }
      const gifts = 1 + Math.floor(random() * 2)
      for (let k = 0; k < gifts; k++) {
        putGift({x: at.x + (k === 0 ? -1 : 1) * (heightOf.tree * 0.35 + random() * 8), y: at.y + 2 + random() * 6})
      }
    },
    // Shows its bar while it's the tool in use
    setHudShown(shown: boolean) {
      bar.setShown(shown)
      bar.setInteractive(shown)
    },
    destroy() {
      window.removeEventListener("pointerdown", onPointerDown, true)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerUp)
      window.removeEventListener("pointercancel", onPointerUp)
      app.ticker.remove(twinkle)
      trees.forEach(({light, starLight}) => {
        light.destroy()
        starLight?.destroy()
      })
      glowLayer.destroy({children: true})
      ghost.destroy({children: true})
      container.destroy({children: true})
    },
  }
}

export {createOrnaments, ornamentAssets}
