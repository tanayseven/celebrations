import {Application, Assets, Container, FederatedPointerEvent, Graphics, Point, PointData, Rectangle, Sprite, Texture} from "pixi.js"
import type {Background} from "../../core/background"
import {haptics, refusalShown} from "../../core/feedback"
import {createHud, cropped} from "../../core/hud"
import type {Lighting} from "../../core/lighting"
import {LL} from "../../core/locale"
import {setOutline} from "../../core/outline"
import {addTooltip, showTooltipOf, Tooltip} from "../../core/tooltip"
import {createTouchMarker} from "../../core/touchMarker"

// A press on something put in the scene only picks it up once it's dragged this far, on
// screen, so a finger held on it to read what it is doesn't
const pickUpSlop = 6
// Dragged where it can't go, it's shown faded
const cantGoAlpha = 0.4

// Where something let go would go, and how to put it there
type Target = {at: PointData, put: () => void}

// Something on a bar: its drawing, the part of it shown, how it's held and how big it
// is in the scene, what it's called and where it goes. Dragged out of the bar, it's
// shown as it'll be put down, and put down where it's let go, if it can go there
type Piece = {
  url: string
  // The drawing's own size, in its SVG's units, and the part of it that's this piece,
  // if it's not all of it
  size: {width: number, height: number}
  crop?: Rectangle
  // Where in that part it's held, and stands once it's put down, as shares of its size
  anchor: PointData
  // How tall that part stands in the scene, in scene units
  height: number
  tint?: number
  name: () => string
  hint: () => string
  // Why it can't be taken from the bar yet, if it can't
  notYet?: () => string | undefined
  // Where it'd go if let go held at a point in the scene, or moved there if it's
  // something put down already, being carried
  target: (at: PointData, moving?: Movable) => Target | undefined
  // How it's shown while it's carried, in scene units, held at its origin, if not as
  // its drawing, as a snowman's carried whole
  draw?: () => Container
}

// Something put in the scene, which can be picked up and moved, or dragged back onto
// the bar to take it away
type Movable = {
  // What's pressed to pick it up
  display: Container
  // What it's carried as
  piece: Piece
  // Hidden while it's carried, and shown again where it was if it can't go where it's let go
  lift: () => void
  drop: () => void
  remove: () => void
}

// Something standing in the scene, by its foot, how far it reaches across and down the
// floor and how tall it is
const standing = (display: Container) => {
  const {width, height} = display
  return {at: {x: display.x, y: display.y}, x: width * 0.42, y: width * 0.17, height}
}

const partOf = (piece: Piece) => piece.crop ?? new Rectangle(0, 0, piece.size.width, piece.size.height)

// Scene units to a unit of a piece's drawing
const unitsOf = (piece: Piece) => piece.height / partOf(piece).height

// A piece's drawing, or its part of it, as loaded: its texture's pixels to a unit of it
const textureOf = (piece: Piece) => {
  const texture = Assets.get<Texture>(piece.url)
  const perUnit = texture.width / piece.size.width
  const part = partOf(piece)
  return {
    texture: piece.crop ? cropped(piece.url, new Rectangle(part.x * perUnit, part.y * perUnit, part.width * perUnit, part.height * perUnit)) : texture,
    perUnit,
  }
}

// A piece as it's put in the scene, held where it stands
const pieceSprite = (piece: Piece) => {
  const {texture, perUnit} = textureOf(piece)
  const sprite = new Sprite(texture)
  sprite.anchor.set(piece.anchor.x, piece.anchor.y)
  sprite.scale.set(unitsOf(piece) / perUnit)
  if (piece.tint !== undefined) {
    sprite.tint = piece.tint
  }
  return sprite
}

// The shape of a drawing, as runs of what's drawn along each row of it, traced at low
// resolution, in shares of its size, worked out once for each
const rowsAcross = 96
type Run = {x: number, y: number, width: number, height: number}
const shapes = new Map<string, Run[]>()
const shapeOf = (app: Application, piece: Piece) => {
  const part = partOf(piece)
  const key = `${piece.url}#${part.x},${part.y},${part.width},${part.height}`
  let runs = shapes.get(key)
  if (!runs) {
    const {texture} = textureOf(piece)
    const holder = new Container()
    const sprite = new Sprite(texture)
    sprite.scale.set(rowsAcross / Math.max(texture.width, texture.height))
    holder.addChild(sprite)
    const {pixels, width, height} = app.renderer.extract.pixels({target: holder, resolution: 1})
    holder.destroy({children: true})
    runs = []
    for (let y = 0; y < height; y++) {
      let start = -1
      for (let x = 0; x <= width; x++) {
        const drawn = x < width && pixels[(y * width + x) * 4 + 3] > 96
        if (drawn && start < 0) {
          start = x
        } else if (!drawn && start >= 0) {
          runs.push({x: start / width, y: y / height, width: (x - start) / width, height: 1 / height})
          start = -1
        }
      }
    }
    shapes.set(key, runs)
  }
  return runs
}

// Its shape, standing in front of the house at a point, so the house's lit windows and
// door don't shine through it. Returned to be moved with it, and destroyed with it
const standIn = (app: Application, lighting: Lighting, piece: Piece, at: PointData) => {
  const part = partOf(piece)
  const units = unitsOf(piece)
  const width = part.width * units
  const height = part.height * units
  const shape = new Graphics()
  shapeOf(app, piece).forEach(run => shape.rect((run.x - piece.anchor.x) * width, (run.y - piece.anchor.y) * height, run.width * width, run.height * height))
  shape.fill(0xffffff)
  shape.position.copyFrom(at)
  lighting.inFrontOfHouse.addChild(shape)
  return shape
}

type Drag = {piece: Piece, sprite: Container, pointerId: number, slot?: number, moving?: Movable, pressedAt?: PointData}

// A bar of pieces to drag into the scene, one of each, which never run out: each dragged
// out of its slot is shown as it'll be put down, snapped to where it'd go, or faded where
// it can't go, and put down where it's let go if it can go there. Let go anywhere else,
// it goes back, and its slot says where it goes. Things put down can be picked up again,
// while the bar's tool is in use, to move them, or to take them away, onto the bar
const createDragBar = (app: Application, background: Background, pieces: Piece[]) => {
  const container = new Container()
  const bar = createHud(app)
  // Above the bar, so whatever's dragged is never hidden behind it
  const dragLayer = new Container()
  dragLayer.sortableChildren = true
  container.addChild(bar.container, dragLayer)
  const touch = createTouchMarker()
  dragLayer.addChild(touch.marker, touch.front)
  background.decorations.sortableChildren = true

  const tooltipOf = (piece: Piece) => (): Tooltip => {
    const reason = piece.notYet?.()
    return {title: piece.name(), lines: reason ? [reason] : [piece.hint()]}
  }
  const slots = pieces.map((piece, idx) => {
    const {texture} = textureOf(piece)
    const slot = bar.addItem(idx, {url: piece.url, crop: texture.frame.clone()})
    if (piece.tint !== undefined) {
      const icon = slot.container.children.find(child => child instanceof Sprite)
      if (icon) {
        icon.tint = piece.tint
      }
    }
    addTooltip(slot.container, tooltipOf(piece))
    slot.container.on("pointerdown", e => take(idx, e))
    return slot
  })

  // Each slot faded while what's in it can't be taken yet
  const render = () => slots.forEach((slot, idx) => slot.show(pieces[idx].notYet?.() !== undefined))

  // Felt, and its slot's tooltip shown, saying where it goes, for something that's gone
  // back from where it was let go, or can't be taken yet
  const refuse = (idx: number) => {
    haptics.refused()
    if (slots[idx]) {
      showTooltipOf(slots[idx].container, undefined, {hideAfter: refusalShown})
    }
  }
  const carried = (piece: Piece) => piece.draw?.() ?? pieceSprite(piece)

  let drag: Drag | undefined
  let hudShown = false
  let active = false

  const start = (next: Drag, at: PointData, pointerType: string) => {
    const {sprite} = next
    sprite.scale.set(sprite.scale.x * background.scale())
    sprite.position.copyFrom(touch.follow(at, pointerType))
    sprite.eventMode = "none"
    dragLayer.addChild(sprite)
    setOutline(sprite, "selected", true)
    drag = next
    follow(at, pointerType)
  }

  const take = (idx: number, e: FederatedPointerEvent) => {
    if (drag) {
      return
    }
    const piece = pieces[idx]
    if (piece.notYet?.() !== undefined) {
      refuse(idx)
      return
    }
    start({piece, sprite: carried(piece), pointerId: e.pointerId, slot: idx, pressedAt: {x: e.global.x, y: e.global.y}}, e.global, e.pointerType)
  }

  // Where what's dragged would go now, shown by a pointer at a point
  let target: Target | undefined
  const follow = (finger: PointData, pointerType: string) => {
    if (!drag) {
      return
    }
    const shown = touch.follow(finger, pointerType)
    const overBar = hudShown && bar.takesBack(shown, finger, drag.pressedAt)
    target = overBar ? undefined : drag.piece.target(background.toScene(shown), drag.moving)
    // Snapped to where it'd go, so it's seen where it'll be put down
    drag.sprite.position.copyFrom(target ? background.decorations.toGlobal(target.at) : shown)
    drag.sprite.alpha = target || overBar ? 1 : cantGoAlpha
  }

  const end = (finger: PointData, pointerType: string) => {
    if (!drag) {
      return
    }
    follow(finger, pointerType)
    const current = drag
    const shown = touch.follow(finger, pointerType)
    const goes = target
    drag = undefined
    target = undefined
    touch.hide()
    current.sprite.destroy({children: true})
    if (hudShown && bar.takesBack(shown, finger, current.pressedAt)) {
      current.moving?.remove()
    } else if (goes) {
      goes.put()
      haptics.placed()
    } else {
      current.moving?.drop()
      refuse(current.slot ?? pieces.indexOf(current.moving!.piece))
    }
    render()
  }

  // Puts back whatever's being dragged, as when the tool's put away
  const cancel = () => {
    if (!drag) {
      return
    }
    const current = drag
    drag = undefined
    target = undefined
    touch.hide()
    current.sprite.destroy({children: true})
    current.moving?.drop()
  }

  // Things put down, which can be picked up again while the tool's in use
  const movables = new Set<Movable>()
  let pressed: {movable: Movable, at: Point, pointerId: number, pointerType: string} | undefined
  const pickable = (movable: Movable) => {
    movable.display.eventMode = active ? "static" : "none"
    movable.display.cursor = "grab"
  }
  const addMovable = (movable: Movable) => {
    movables.add(movable)
    addTooltip(movable.display, () => ({title: movable.piece.name(), lines: [LL.tooltip.move()]}))
    movable.display.on("pointerdown", e => {
      if (!drag) {
        pressed = {movable, at: e.global.clone(), pointerId: e.pointerId, pointerType: e.pointerType}
      }
    })
    pickable(movable)
  }
  const removeMovable = (movable: Movable) => {
    movables.delete(movable)
  }

  const toStage = (e: PointerEvent) => {
    const point = new Point()
    app.renderer.events.mapPositionToPoint(point, e.clientX, e.clientY)
    return point
  }
  const onPointerMove = (e: PointerEvent) => {
    const finger = toStage(e)
    if (pressed && e.pointerId === pressed.pointerId && Math.hypot(finger.x - pressed.at.x, finger.y - pressed.at.y) > pickUpSlop) {
      const {movable} = pressed
      pressed = undefined
      if (movables.has(movable) && !drag) {
        movable.lift()
        start({piece: movable.piece, sprite: carried(movable.piece), pointerId: e.pointerId, moving: movable}, finger, e.pointerType)
      }
    }
    if (drag && e.pointerId === drag.pointerId) {
      follow(finger, e.pointerType)
    }
  }
  const onPointerUp = (e: PointerEvent) => {
    if (pressed?.pointerId === e.pointerId) {
      pressed = undefined
    }
    if (drag && e.pointerId === drag.pointerId) {
      if (e.type === "pointercancel") {
        cancel()
      } else {
        end(toStage(e), e.pointerType)
      }
    }
  }
  // A second finger put down while one's dragging or pressing is the start of a pinch,
  // so whatever it's dragging goes back
  const onPointerDown = (e: PointerEvent) => {
    if (drag && e.pointerId !== drag.pointerId) {
      cancel()
    }
    if (pressed && e.pointerId !== pressed.pointerId) {
      pressed = undefined
    }
  }
  window.addEventListener("pointerdown", onPointerDown, true)
  window.addEventListener("pointermove", onPointerMove)
  window.addEventListener("pointerup", onPointerUp)
  window.addEventListener("pointercancel", onPointerUp)

  render()

  return {
    container,
    // The bar itself, which slides in and out, for anything to show with it
    barContainer: bar.container,
    layout: bar.layout,
    firstSlot: () => bar.slotAt(0),
    slotAt: (idx: number) => bar.slotAt(idx),
    slots: slots.map(slot => slot.container),
    render,
    addMovable,
    removeMovable,
    // What's been put down and is shown, by where it stands, how far it reaches across
    // and down the floor, as the floor's seen at a slant, and how tall it stands, for the
    // people on the porch to walk round and admire
    standingAt: () => [...movables].filter(({display}) => display.visible).map(({display}) => standing(display)),
    setHudShown(shown: boolean) {
      hudShown = shown
      bar.setShown(shown)
      bar.setInteractive(shown)
    },
    // Things put down can only be picked up while the tool's in use
    setActive(value: boolean) {
      active = value
      movables.forEach(pickable)
      if (!active) {
        pressed = undefined
        cancel()
      }
    },
    destroy() {
      window.removeEventListener("pointerdown", onPointerDown, true)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerUp)
      window.removeEventListener("pointercancel", onPointerUp)
      container.destroy({children: true})
    },
  }
}

type DragBar = ReturnType<typeof createDragBar>

export {createDragBar, pieceSprite, standIn, standing, unitsOf}
export type {DragBar, Movable, Piece, Target}
