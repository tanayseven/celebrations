import {Application} from "pixi.js"
import type {Background} from "../../core/background"
import type {Lighting} from "../../core/lighting"
import {LL} from "../../core/locale"
import {createBuild} from "./builder"
import drawing from "./crib.json"

// The crib's parts, in the order it's put together, each drawn where it goes in the same
// canvas (scripts/art/christmas-decor.py)
const order = ["stable", "manger", "baby", "mary", "joseph", "animals", "shepherd", "kings", "angel", "star"] as const
type Part = (typeof order)[number]
const urlOf = (part: Part) => `sprites/christmas/decor/crib-${part}.svg`
const cribAssets = order.map(urlOf)

// The crib, the nativity in its stable, put together a step at a time: the stable
// dragged onto the porch, then the manger, the baby Jesus in it, Mary and Joseph, the ox
// and the donkey, a shepherd with a lamb, the three kings bearing their gifts, an angel
// under the roof, and the star over it all, each from the bar, in that order. It's drawn
// back to front, whatever order it's put together in, so the animals stand behind Mary
// and Joseph. It stands about as tall as the door
const createCrib = (app: Application, background: Background, lighting: Lighting) =>
  createBuild(app, background, lighting, {
    order, urlOf, drawing, canvasHeight: 112,
    layers: ["stable", "star", "angel", "animals", "joseph", "kings", "manger", "baby", "mary", "shepherd"],
    // In the manger, under the roof, or over it, so they cast no shadow of their own
    flat: ["baby", "angel", "star"],
    name: part => LL.christmas.cribParts[part](),
    hint: part => part === "stable" ? LL.christmas.cribStart() : LL.christmas.cribPlace(),
    wholeName: () => LL.christmas.cribName(),
    finished: () => LL.christmas.cribFinished(),
    done: "cribBuilt",
  })

export {createCrib, cribAssets}
