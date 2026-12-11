import {createHouseLights, fairyLightAssets} from "../../core/fairyLights"
import {createGuests, familyFor} from "../../core/guests"
import {LL} from "../../core/locale"
import {createNameplates} from "../../core/nameplates"
import {decorateNeighbours} from "../../core/neighbours"
import {createStreet, Festival, startTools, ToolControls} from "../../core/scene"
import type {RailItem} from "../../core/sideRail"
import {createWind} from "../../core/wind"
import {createCrib, cribAssets} from "./crib"
import {makeChristmasLook} from "./family"
import {createOrnaments, ornamentAssets} from "./ornaments"
import {createOutdoor, outdoorAssets} from "./outdoor"
import {createSnowman, snowmanAssets} from "./snowman"
import {createSnow} from "./snow"
import {europeanStreet} from "./street"

type Tool = "ornaments" | "decorate" | "outdoor" | "snowman" | "crib"

const treeIconUrl = "sprites/icons/christmas-tree.svg"
// The side rail's tools, in order, each with its icon
const tools: RailItem<Tool>[] = [
  {name: "ornaments", icon: treeIconUrl, label: () => LL.christmas.decorations()},
  {name: "decorate", icon: "sprites/icons/fairy-lights.svg", label: () => LL.tools.decorate()},
  {name: "outdoor", icon: "sprites/icons/wreath.svg", label: () => LL.christmas.outdoor()},
  {name: "snowman", icon: "sprites/icons/snowman.svg", label: () => LL.christmas.snowman()},
  {name: "crib", icon: "sprites/icons/crib.svg", label: () => LL.christmas.crib()},
]

// Where each neighbour's tree stands on its porch: this far across it, and this far
// forward of its back edge, in scene units
const neighbourTree = {across: 0.8, forward: 34}

// Christmas night on a snowy European street, with snow falling: a tree to put up on the
// porch, bare, with a star, baubles and lights to put on it and presents round it, fairy
// lights to string along the house, a wreath and bells to hang on it, Santa, a reindeer
// and a sleigh to stand on the porch, and a snowman and a crib, the nativity in its
// stable, to build, a step at a time. Each is dragged out of its bar. The neighbours have
// put up their trees and lights already, and a family's out on every porch in their
// Christmas best
const christmas: Festival = {
  textures: [...fairyLightAssets, ...ornamentAssets, ...outdoorAssets, ...snowmanAssets, ...cribAssets, ...tools.map(tool => tool.icon)],
  images: [],
  // Its controls picked out in holly red, not Diwali's gold, with a deep red behind the
  // tool that's picked
  theme: {highlight: 0xff4d5e, behind: 0x3d0f15},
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
    const outdoor = loaded(outdoorAssets) ? createOutdoor(app, background, lighting) : undefined
    if (outdoor) {
      controls.outdoor = outdoor
    }
    const snowman = loaded(snowmanAssets) ? createSnowman(app, background, lighting) : undefined
    if (snowman) {
      controls.snowman = snowman
    }
    const crib = loaded(cribAssets) ? createCrib(app, background, lighting) : undefined
    if (crib) {
      controls.crib = crib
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
    // A family out on each house's porch, unless asked not to be, as the tests that look at
    // what's on screen do: they walk round the trees, presents, Santa, snowmen and cribs,
    // go over to admire them, and cheer and clap as the player puts something up
    if (new URLSearchParams(window.location.search).get("guests") !== "off") {
      const standing = () => [ornaments, outdoor, snowman, crib].flatMap(tool => tool?.standingAt() ?? [])
      const porch = {
        standing,
        sights: () => standing().map(({at, height}) => ({x: at.x, y: at.y - height * 0.6})),
        admireWith: "wave" as const,
      }
      background.houses.forEach(({porch: floor, door, pots}, idx) => {
        createGuests(app, background, lighting, porch, {floor, door, pots}, familyFor(idx + 1, makeChristmasLook),
          idx === background.home() ? "player" : "neighbour")
      })
    }
    startTools(stage, street, tools, controls, loaded)
  },
}

export {christmas}
