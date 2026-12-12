import {Application, Container, PointData, Rectangle, Text} from "pixi.js"
import {fontFamily} from "../../core/app"
import type {Background} from "../../core/background"
import {hudFrame} from "../../core/hud"
import type {Lighting} from "../../core/lighting"
import {LL} from "../../core/locale"
import {setOutline} from "../../core/outline"
import {happen} from "../../core/happenings"
import {report} from "../../core/progress"
import type {Progress} from "../../core/progress"
import {createDragBar, Movable, Piece, pieceSprite, standIn} from "./dragBar"

// The step's line over the bar, this far above it, on screen
const stepAbove = 16

// Where each part of something built is drawn in their shared canvas
// (scripts/art/christmas-decor.py writes it beside them), and where in it the whole
// thing stands
type Drawing = {
  canvas: {width: number, height: number}
  stands: PointData
  parts: Record<string, {x: number, y: number, width: number, height: number}>
}

// Something built a step at a time, such as a snowman or a crib: its parts, in the order
// they're put on, each drawn where it goes in the same canvas, so they're put together by
// putting them all where it stands
type Build<Part extends string> = {
  order: readonly Part[]
  urlOf: (part: Part) => string
  drawing: Drawing
  // How tall its canvas stands in the scene, in scene units
  canvasHeight: number
  // The parts drawn back to front, if not in the order they're put on
  layers?: readonly Part[]
  // The parts that are on others already, which cast no shadow of their own
  flat?: readonly Part[]
  name: (part: Part) => string
  hint: (part: Part) => string
  // What the whole thing's called, and what's said once it's finished
  wholeName: () => string
  finished: () => string
  done: Progress
}

// Something built a step at a time: its first part dragged onto the porch, then each of
// the others onto it, from the bar, in order. The bar fades whatever's not next, and a
// line over it says which step it's at and what to do; the part to take next is
// outlined. Each part's let go anywhere on it and goes where it belongs. A finished one,
// or one being built, can be picked up and moved whole, or dragged back onto the bar to
// take it away, and another built
const createBuild = <Part extends string>(app: Application, background: Background, lighting: Lighting, build: Build<Part>) => {
  const {order, urlOf, drawing, canvasHeight} = build
  const units = canvasHeight / drawing.canvas.height
  const {stands} = drawing
  type Snowman = {at: PointData, parts: Part[], figure: Container, shapes: Container}
  const layerOf = (part: Part) => (build.layers ?? order).indexOf(part)
  const snowmen: Snowman[] = []
  // The one being built, if one is
  let building: Snowman | undefined
  const next = () => building ? building.parts.length : 0
  const finished = (snowman: Snowman) => snowman.parts.length === order.length

  // Each part, as it's carried from the bar: its drawing, cropped to it in the canvas they
  // share, held by its middle
  const partPiece = (part: Part, idx: number): Piece => {
    const crop = drawing.parts[part]
    const middle = {x: crop.x + crop.width / 2, y: crop.y + crop.height / 2}
    return {
      url: urlOf(part), size: {width: crop.width, height: crop.height},
      anchor: {x: 0.5, y: 0.5}, height: crop.height * units,
      name: () => build.name(part), hint: () => build.hint(part),
      notYet: () => next() === idx ? undefined : LL.christmas.notYet({part: build.name(order[next()])}),
      target: at => {
        if (idx === 0) {
          // Where it'd stand, below the middle of the ball
          const foot = {x: at.x + (stands.x - middle.x) * units, y: at.y + (stands.y - middle.y) * units}
          return background.isOnHomePorch(foot) ? {at, put: () => start(foot)} : undefined
        }
        if (!building || next() !== idx) {
          return undefined
        }
        const {at: foot} = building
        const on = at.x >= foot.x - stands.x * units && at.x <= foot.x + (drawing.canvas.width - stands.x) * units
          && at.y >= foot.y - stands.y * units && at.y <= foot.y + 4
        const snowman = building
        return on ? {
          at: {x: foot.x + (middle.x - stands.x) * units, y: foot.y + (middle.y - stands.y) * units},
          put: () => add(snowman, part),
        } : undefined
      },
    }
  }
  const pieces = order.map(partPiece)
  // A part as it's put on, held where the whole thing stands, so it's just where it goes
  const fitted = (part: Part): Piece => {
    const crop = drawing.parts[part]
    return {
      ...pieces[order.indexOf(part)],
      anchor: {x: (stands.x - crop.x) / crop.width, y: (stands.y - crop.y) / crop.height},
    }
  }

  // A snowman, carried whole, held where it stands
  const wholePiece = (snowman: Snowman): Piece => ({
    ...pieces[0], name: build.wholeName, hint: () => "", notYet: undefined,
    target: (at, moving) => background.isOnHomePorch(at) && moving ? {at, put: () => move(snowman, at)} : undefined,
    draw: () => {
      const whole = new Container()
      ;[...snowman.parts].sort((p, q) => layerOf(p) - layerOf(q)).forEach(part => whole.addChild(pieceSprite(fitted(part))))
      return whole
    },
  })

  const bar = createDragBar(app, background, pieces)
  // Which step it's at, over the bar
  const line = new Text({
    text: "",
    style: {fontFamily, fontSize: 20, fill: 0xffffff, stroke: {color: 0x000000, width: 4}, align: "center", wordWrap: true, wordWrapWidth: 700},
  })
  line.anchor.set(0.5, 1)
  line.eventMode = "none"
  line.visible = false
  bar.barContainer.addChild(line)

  const render = () => {
    const step = next()
    line.text = building || snowmen.length === 0
      ? `${LL.christmas.step({step: step + 1, steps: order.length})}: ${build.hint(order[step])}`
      : build.finished()
    bar.slots.forEach((slot, idx) => setOutline(slot, "hint", line.visible && idx === step))
    bar.render()
  }
  // In the bar's own units, as it's shrunk to fit narrow screens, and slides in and out
  const layout = () => {
    bar.layout()
    const frame = hudFrame(app.screen)
    line.style.wordWrapWidth = Math.max(200, (app.screen.width - 48) / frame.scale)
    line.position.set(0, -frame.height / frame.scale / 2 - stepAbove)
  }

  // The snowman's outline, where it is, standing in front of the house
  const hitArea = (snowman: Snowman) => {
    const crops = snowman.parts.map(part => drawing.parts[part])
    const left = Math.min(...crops.map(crop => crop.x))
    const top = Math.min(...crops.map(crop => crop.y))
    const right = Math.max(...crops.map(crop => crop.x + crop.width))
    const bottom = Math.max(...crops.map(crop => crop.y + crop.height))
    return new Rectangle((left - stands.x) * units, (top - stands.y) * units, (right - left) * units, (bottom - top) * units)
  }

  const start = (at: PointData) => {
    const figure = new Container()
    figure.sortableChildren = true
    figure.position.copyFrom(at)
    figure.zIndex = at.y
    background.decorations.addChild(figure)
    const shapes = new Container()
    lighting.inFrontOfHouse.addChild(shapes)
    const snowman: Snowman = {at: {x: at.x, y: at.y}, parts: [], figure, shapes}
    snowmen.push(snowman)
    building = snowman
    const movable: Movable = {
      display: figure, piece: wholePiece(snowman),
      lift: () => show(snowman, false),
      drop: () => show(snowman, true),
      remove: () => {
        snowmen.splice(snowmen.indexOf(snowman), 1)
        if (building === snowman) {
          building = undefined
        }
        figure.destroy({children: true})
        shapes.destroy({children: true})
        bar.removeMovable(movable)
        render()
      },
    }
    add(snowman, order[0])
    bar.addMovable(movable)
  }
  const add = (snowman: Snowman, part: Part) => {
    const sprite = pieceSprite(fitted(part))
    sprite.eventMode = "none"
    sprite.zIndex = layerOf(part)
    snowman.figure.addChild(sprite)
    snowman.parts.push(part)
    snowman.figure.hitArea = hitArea(snowman)
    // Its shape, but the eyes, nose and buttons, which are on it already
    if (!build.flat?.includes(part)) {
      const shape = standIn(app, lighting, pieces[order.indexOf(part)], {x: 0, y: 0})
      const crop = drawing.parts[part]
      shape.position.set((crop.x + crop.width / 2 - stands.x) * units, (crop.y + crop.height / 2 - stands.y) * units)
      snowman.shapes.addChild(shape)
      snowman.shapes.position.copyFrom(snowman.at)
    }
    if (finished(snowman)) {
      building = undefined
      report(build.done)
    }
    happen("decorated", {x: snowman.at.x, y: snowman.at.y - canvasHeight * 0.5})
    render()
  }
  const show = (snowman: Snowman, shown: boolean) => {
    snowman.figure.visible = shown
    snowman.shapes.visible = shown
  }
  const move = (snowman: Snowman, to: PointData) => {
    snowman.at = {x: to.x, y: to.y}
    snowman.figure.position.copyFrom(to)
    snowman.figure.zIndex = to.y
    snowman.shapes.position.copyFrom(to)
    show(snowman, true)
  }

  render()
  layout()

  return {
    ...bar,
    layout,
    setHudShown(shown: boolean) {
      bar.setHudShown(shown)
      line.visible = shown
      render()
    },
  }
}

export {createBuild}
export type {Build, Drawing}
