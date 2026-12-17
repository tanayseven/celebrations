import {Application} from "pixi.js"
import type {Background} from "../../core/background"
import type {Lighting} from "../../core/lighting"
import {LL} from "../../core/locale"
import {createBuild} from "./builder"
import drawing from "./snowman.json"

// The snowman's parts, in the order it's built, each drawn where it goes in the same
// canvas (scripts/art/christmas-decor.py)
const order = ["base", "middle", "head", "eyes", "nose", "buttons", "arms", "scarf", "hat"] as const
type Part = (typeof order)[number]
const urlOf = (part: Part) => `sprites/christmas/decor/snowman-${part}.svg`
const snowmanAssets = order.map(urlOf)

// A snowman, built a step at a time: a big snowball dragged onto the porch, then a
// smaller one onto it, its head, its coal eyes and smile, its carrot nose, its buttons,
// its stick arms, its scarf and its hat, each from the bar, in that order. It's a little
// shorter than the door
const createSnowman = (app: Application, background: Background, lighting: Lighting) =>
  createBuild(app, background, lighting, {
    order, urlOf, drawing, canvasHeight: 100,
    // On the snowman already, so they cast no shadow of their own
    flat: ["eyes", "nose", "buttons"],
    name: part => LL.christmas.parts[part](),
    hint: part => LL.christmas.parts[`${part}Hint`](),
    wholeName: () => LL.christmas.snowmanName(),
    finished: () => LL.christmas.finished(),
    done: "snowmanBuilt",
  })

export {createSnowman, snowmanAssets}
