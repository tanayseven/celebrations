import {Application, Graphics, PointData, Sprite} from "pixi.js"
import type {Background} from "../../core/background"
import type {Lighting} from "../../core/lighting"
import {LL} from "../../core/locale"
import {happen} from "../../core/happenings"
import {report} from "../../core/progress"
import {createDragBar, Movable, Piece, pieceSprite, standIn} from "./dragBar"

const art = "sprites/christmas/decor"
const urls = {
  wreath: `${art}/wreath.svg`,
  bells: `${art}/bells.svg`,
  santa: `${art}/santa.svg`,
  reindeer: `${art}/reindeer.svg`,
  sleigh: `${art}/sleigh.svg`,
}
const outdoorAssets = Object.values(urls)

// Hung on the house, they're drawn over it but behind everything on the porch
const onHouseZ = 2
// Let go this near the door, in scene units, they're hung on it
const doorReach = 12

type Placed = {sprite: Sprite, shape: Graphics}

// The outdoor decorations: a wreath and bells to hang on the house, on its door, where
// they're hung just so, or anywhere on its walls, and Santa, a reindeer and his sleigh
// to stand on the porch in front of it. Each can be picked up again and moved, or dragged
// back onto the bar to take it away
const createOutdoor = (app: Application, background: Background, lighting: Lighting) => {
  const home = () => background.houses[background.home()]
  const onHome = (at: PointData) => background.houseAt(at) === background.home()
  // Where something let go at a point would hang on the house: on the door, where the
  // door has it, if it's let go near the door, or where it's let go on a wall
  const onHouse = (onDoor: (door: {left: number, right: number, top: number, bottom: number}) => PointData) => (at: PointData) => {
    const {door} = home()
    if (at.x >= door.left - doorReach && at.x <= door.right + doorReach && at.y >= door.top - doorReach && at.y <= door.bottom + doorReach) {
      return onDoor(door)
    }
    return onHome(at) ? at : undefined
  }
  const onPorch = (at: PointData) => background.isOnHomePorch(at) ? at : undefined

  const tips = LL.christmas
  const placed = new Map<Movable, Placed>()
  const piece = (
    url: string, size: {width: number, height: number}, anchor: PointData, height: number,
    name: () => string, hint: () => string, where: (at: PointData) => PointData | undefined, z?: number,
  ): Piece => {
    const made: Piece = {
      url, size, anchor, height, name, hint,
      target: (at, moving) => {
        const to = where(at)
        return to ? {at: to, put: () => put(made, to, z ?? to.y, moving)} : undefined
      },
    }
    return made
  }
  const pieces = [
    // On the door, on its leaf, swung open, a third of the way down
    piece(urls.wreath, {width: 120, height: 140}, {x: 0.5, y: 60 / 140}, 20, () => tips.wreath(), () => tips.wreathHint(),
      onHouse(door => ({x: door.left + (door.right - door.left) * 0.15, y: door.top + (door.bottom - door.top) * 0.32})), onHouseZ),
    // Over the middle of the door, from its lintel
    piece(urls.bells, {width: 120, height: 120}, {x: 0.5, y: 22 / 120}, 22, () => tips.bells(), () => tips.bellsHint(),
      onHouse(door => ({x: (door.left + door.right) / 2, y: door.top + 4})), onHouseZ),
    piece(urls.santa, {width: 200, height: 300}, {x: 0.5, y: 1}, 88, () => tips.santa(), () => tips.santaHint(), onPorch),
    piece(urls.reindeer, {width: 260, height: 240}, {x: 0.5, y: 1}, 66, () => tips.reindeer(), () => tips.reindeerHint(), onPorch),
    piece(urls.sleigh, {width: 320, height: 200}, {x: 0.5, y: 1}, 58, () => tips.sleigh(), () => tips.sleighHint(), onPorch),
  ]
  const bar = createDragBar(app, background, pieces)

  const show = ({sprite, shape}: Placed, shown: boolean) => {
    sprite.visible = shown
    shape.visible = shown
  }
  const put = (made: Piece, at: PointData, z: number, moving?: Movable) => {
    const already = moving && placed.get(moving)
    if (already) {
      already.sprite.position.copyFrom(at)
      already.sprite.zIndex = z
      already.shape.position.copyFrom(at)
      show(already, true)
      return
    }
    const sprite = pieceSprite(made)
    sprite.position.copyFrom(at)
    sprite.zIndex = z
    background.decorations.addChild(sprite)
    const thing: Placed = {sprite, shape: standIn(app, lighting, made, at)}
    const movable: Movable = {
      display: sprite, piece: made,
      lift: () => show(thing, false),
      drop: () => show(thing, true),
      remove: () => {
        sprite.destroy()
        thing.shape.destroy()
        placed.delete(movable)
        bar.removeMovable(movable)
      },
    }
    placed.set(movable, thing)
    bar.addMovable(movable)
    report("decorationPlaced")
    happen("decorated", {x: at.x, y: at.y - made.height * made.anchor.y * 0.6})
  }

  return bar
}

export {createOutdoor, outdoorAssets}
