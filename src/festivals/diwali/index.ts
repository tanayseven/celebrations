import {fairyLightAssets, createHouseLights} from "../../core/fairyLights"
import {startHints} from "../../core/hints"
import {LL} from "../../core/locale"
import {createNameplates} from "../../core/nameplates"
import {createStreet, Festival, startTools, ToolControls} from "../../core/scene"
import type {RailItem} from "../../core/sideRail"
import {createWind} from "../../core/wind"
import {createBins} from "./bins"
import {createDiyaInventory, diyaAssets, diyaImages} from "./diyaInventory"
import {createFireworks, fireworksAssets} from "./fireworks"
import {showGreeting} from "./greeting"
import {createGuests, familyFor} from "../../core/guests"
import {diwaliHeld, firstFamily, guestFireworks, makeLook} from "./guestFigures"
import {createKandils, kandilAssets} from "./kandil"
import type {Lightable} from "./matchstick"
import {freePlayUrl, greetingUrl, showModeMenu} from "./modeMenu"
import {decorateNeighbours} from "../../core/neighbours"
import {createRangoli} from "./rangoli"
import {createSkyFireworks} from "./skyFireworks"
import {isTourRunning, runTour} from "./tour"
import {createWindBlown} from "./windBlown"

type Tool = "diyas" | "fireworks" | "kandil" | "decorate" | "rangoli"

// The side rail's tools, in order, each with its icon
const tools: RailItem<Tool>[] = [
  {name: "diyas", icon: "sprites/icons/diya.svg", label: () => LL.tools.diyas()},
  {name: "fireworks", icon: "sprites/icons/firecracker.svg", label: () => LL.tools.fireworks()},
  {name: "kandil", icon: "sprites/icons/kandil.svg", label: () => LL.tools.kandil()},
  {name: "decorate", icon: "sprites/icons/fairy-lights.svg", label: () => LL.tools.decorate()},
  {name: "rangoli", icon: "sprites/icons/rangoli.svg", label: () => LL.tools.rangoli()},
]

// Diwali night on the street: diyas to light, fireworks to set off, kandils and fairy
// lights to hang and rangoli to draw, with families out on every porch celebrating, and
// fireworks going up all over the city. Or a video greeting to send, from its menu
const diwali: Festival = {
  textures: [...fairyLightAssets, ...diyaAssets, ...fireworksAssets, ...kandilAssets, ...tools.map(tool => tool.icon)],
  images: [...diyaImages, freePlayUrl, greetingUrl],
  music: ["audio/background/diwali-vibes-1.mp3", "audio/background/diwali-vibes-2.mp3"],
  play: async stage => {
    const {app, audio} = stage
    // Free play, or a video greeting, picked every time. A greeting's recorded and sent on
    // a screen of its own, and then it's back to the menu
    while (await showModeMenu() === "greeting") {
      await showGreeting(audio)
    }
    const street = await createStreet(stage, LL.housePicker.hint())
    if (!street) {
      return
    }
    const {background, lighting, loaded} = street
    // Fireworks going up all over the city, bursting just above its buildings
    createSkyFireworks(app, background, lighting, audio).catch(error => console.error("Couldn't set off the city's fireworks", error))
    // A light breeze with now and then a gust, carrying leaves and petals past the house
    // and blowing the fireworks' smoke and sparks, the fairy lights and the kandils about
    const wind = createWind(app)
    createWindBlown(app, background, lighting, wind)

    const controls: Partial<Record<Tool, ToolControls>> = {}
    // What either bar's matchstick can light: diyas and fireworks alike
    const lightables: Lightable[] = []
    const diyas = loaded(diyaAssets) ? createDiyaInventory(app, background, lighting, audio, lightables) : undefined
    if (diyas) {
      diyas.setInteractive(true)
      controls.diyas = diyas
    }
    // A waste bin on each porch, for what's burnt out
    const bins = createBins(background)
    const fireworks = loaded(fireworksAssets) ? createFireworks(app, background, lighting, audio, wind, lightables, bins) : undefined
    if (fireworks) {
      fireworks.setInteractive(true)
      controls.fireworks = fireworks
    }
    const kandils = loaded(kandilAssets) ? createKandils(app, background, lighting, wind) : undefined
    if (kandils) {
      controls.kandil = kandils
    }
    const lights = loaded(fairyLightAssets) ? createHouseLights(app, background, lighting, wind) : undefined
    if (lights) {
      controls.decorate = lights
    }
    const rangoli = createRangoli(app, background, lighting)
    controls.rangoli = rangoli
    // Every other house on the street, decorated already by its family
    decorateNeighbours(background, {lights, kandils, rangoli})
    // Each house's name, over its door
    createNameplates(background, lighting)
    // A family out on each house's porch to celebrate, unless asked not to be, as the
    // tests that look at what's on screen do. The main house's family is drawn to suit
    // it, and each other house's made up for it, the same every time. The player's family
    // leaves the decorating to them, lighting what they leave unlit and clearing up; the
    // neighbours put out diyas and set off fireworks of their own
    if (new URLSearchParams(window.location.search).get("guests") !== "off") {
      background.houses.forEach(({name, porch, door, pots}, idx) => {
        const home = {floor: porch, door, pots, bin: bins.at(idx)}
        createGuests(app, background, lighting, {diyas, fireworks, kandils, rangoli, fireworkKinds: guestFireworks, holdable: diwaliHeld}, home,
          name === "deepaNiwas" ? firstFamily : familyFor(idx + 1, makeLook), idx === background.home() ? "player" : "neighbour")
      })
    }
    // A "?" badge, and a faint outline, on whatever's placed and still to be finished,
    // such as an unlit diya, which shows what to do next with it
    startHints(app)

    // The first time, after how to zoom, a guided first run through lighting a diya and a
    // firework, which covers what the diyas' and fireworks' first steps would show. It can
    // be gone through again from the settings
    startTools(stage, street, tools, controls, loaded, {
      name: "tour",
      title: () => LL.tour.title(),
      replay: () => LL.tour.replay(),
      isRunning: isTourRunning,
      run: ({selected, select, railButton, slot, rememberIntroduced}) => {
        rememberIntroduced("diyas")
        rememberIntroduced("fireworks")
        return runTour({app, background, selected, select, railButton, slot, lastDiya: () => diyas?.placedAt().at(-1)})
      },
    })
  },
}

export {diwali}
