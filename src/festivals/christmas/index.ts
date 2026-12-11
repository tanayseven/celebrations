import {createHouseLights, fairyLightAssets} from "../../core/fairyLights"
import {LL} from "../../core/locale"
import {createNameplates} from "../../core/nameplates"
import {decorateNeighbours} from "../../core/neighbours"
import {createStreet, Festival, startTools, ToolControls} from "../../core/scene"
import type {RailItem} from "../../core/sideRail"
import {createWind} from "../../core/wind"
import {createOrnaments, ornamentAssets} from "./ornaments"
import {createOutdoor, outdoorAssets} from "./outdoor"
import {createSnowman, snowmanAssets} from "./snowman"
import {createSnow} from "./snow"
import {europeanStreet} from "./street"

type Tool = "ornaments" | "decorate" | "outdoor" | "snowman"

const treeIconUrl = "sprites/icons/christmas-tree.svg"
// The side rail's tools, in order, each with its icon
const tools: RailItem<Tool>[] = [
  {name: "ornaments", icon: treeIconUrl, label: () => LL.christmas.decorations()},
  {name: "decorate", icon: "sprites/icons/fairy-lights.svg", label: () => LL.tools.decorate()},
  {name: "outdoor", icon: "sprites/icons/wreath.svg", label: () => LL.christmas.outdoor()},
  {name: "snowman", icon: "sprites/icons/snowman.svg", label: () => LL.christmas.snowman()},
]

// Where each neighbour's tree stands on its porch: this far across it, and this far
// forward of its back edge, in scene units
const neighbourTree = {across: 0.8, forward: 34}

// Christmas night on a snowy European street, with snow falling: a tree to put up on the
// porch, bare, with a star, baubles and lights to put on it and presents round it, fairy
// lights to string along the house, a wreath and bells to hang on it, Santa, a reindeer
// and a sleigh to stand on the porch, and a snowman to build, a step at a time. Each is
// dragged out of its bar. The neighbours have put up their trees and lights already
const christmas: Festival = {
  textures: [...fairyLightAssets, ...ornamentAssets, ...outdoorAssets, ...snowmanAssets, ...tools.map(tool => tool.icon)],
  images: [],
  // Sleigh bells, one track after the other
  music: ["audio/background/jolly-sleigh-bells-1.mp3", "audio/background/jolly-sleigh-bells-2.mp3"],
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
    if (loaded(outdoorAssets)) {
      controls.outdoor = createOutdoor(app, background, lighting)
    }
    if (loaded(snowmanAssets)) {
      controls.snowman = createSnowman(app, background, lighting)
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
