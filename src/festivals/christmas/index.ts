import {createHouseLights, fairyLightAssets} from "../../core/fairyLights"
import {LL} from "../../core/locale"
import {createNameplates} from "../../core/nameplates"
import {decorateNeighbours} from "../../core/neighbours"
import {createStreet, Festival, startTools, ToolControls} from "../../core/scene"
import type {RailItem} from "../../core/sideRail"
import {createWind} from "../../core/wind"
import {createOrnaments, ornamentAssets} from "./ornaments"
import {createSnow} from "./snow"
import {europeanStreet} from "./street"

type Tool = "ornaments" | "decorate"

const treeIconUrl = "sprites/icons/christmas-tree.svg"
// The side rail's tools, in order, each with its icon
const tools: RailItem<Tool>[] = [
  {name: "ornaments", icon: treeIconUrl, label: () => LL.christmas.decorations()},
  {name: "decorate", icon: "sprites/icons/fairy-lights.svg", label: () => LL.tools.decorate()},
]

// Where each neighbour's tree stands on its porch: this far across it, and this far
// forward of its back edge, in scene units
const neighbourTree = {across: 0.8, forward: 34}

// Christmas night on a snowy European street, with snow falling: a tree to put up on the
// porch, with a star on top, baubles to hang on it and presents round it, and fairy
// lights to string along the house. The neighbours have put up their trees and lights
// already
const christmas: Festival = {
  textures: [...fairyLightAssets, ...ornamentAssets, ...tools.map(tool => tool.icon)],
  images: [],
  play: async stage => {
    const {app} = stage
    const street = await createStreet(stage, LL.christmas.housePickerHint(), europeanStreet)
    if (!street) {
      return
    }
    const {background, lighting, loaded} = street
    // A light breeze with now and then a gust, drifting the snow and swinging the lights
    const wind = createWind(app)
    createSnow(app, background, lighting, wind)

    const controls: Partial<Record<Tool, ToolControls>> = {}
    const ornaments = loaded(ornamentAssets) ? createOrnaments(app, background, lighting) : undefined
    if (ornaments) {
      controls.ornaments = ornaments
    }
    const lights = loaded(fairyLightAssets) ? createHouseLights(app, background, lighting, wind) : undefined
    if (lights) {
      controls.decorate = lights
    }
    // Every other house on the street, its lights strung and its tree up already
    decorateNeighbours(background, {lights})
    if (ornaments) {
      background.houses.forEach(({porch}, idx) => {
        if (idx === background.home()) {
          return
        }
        const left = Math.min(...porch.map(point => point.x))
        const right = Math.max(...porch.map(point => point.x))
        const back = Math.min(...porch.map(point => point.y))
        ornaments.putFixed({x: left + (right - left) * neighbourTree.across, y: back + neighbourTree.forward}, idx * 7919 + 25)
      })
    }
    // Each house's name, over its door
    createNameplates(background, lighting)
    startTools(stage, street, tools, controls, loaded)
  },
}

export {christmas}
