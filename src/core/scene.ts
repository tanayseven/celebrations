import {Assets} from "pixi.js"
import type {Application, Container, FederatedPointerEvent, PointData} from "pixi.js"
import type {Locales} from "../i18n/i18n-types"
import type {AudioControl} from "./audioControl"
import {addBackgroundAssets, backgroundAssets, createBackground, houses as street, lookAssets, streetLook} from "./background"
import type {StreetLook} from "./background"
import {forgetHouse, savedHouse, showHousePicker} from "./housePicker"
import {createHudToggle} from "./hudToggle"
import {isLanguagePickerOpen} from "./languagePicker"
import {createHouseDetail} from "./houseDetail"
import {createLighting} from "./lighting"
import {createLoader, loadAssets} from "./loader"
import {LL} from "./locale"
import type {createPortraitWarning} from "./portraitWarning"
import {createRating} from "./rating"
import {createRoad} from "./road"
import {createScreenshotButton} from "./screenshot"
import {createSettings, isSettingsOpen, textButton} from "./settings"
import {RailItem, createSideRail} from "./sideRail"
import {createSkyline} from "./skyline"
import {addTooltip, showTooltipOf} from "./tooltip"
import {buttonRadius, createZoomControls} from "./zoomControls"
import {showZoomTutorial} from "./zoomTutorial"
import type {Theme} from "./theme"

type Layout = {layout: () => void}

// What a festival's handed once the app's started, after the splashes: the app, the
// music, the language it's in, the notice to turn the phone sideways, whatever's on
// screen, to be laid out again when the window changes size, and the assets that
// couldn't be loaded
type Stage = {
  app: Application
  audio: AudioControl
  locale: Locales
  portraitWarning: ReturnType<typeof createPortraitWarning>
  screens: Layout[]
  failed: Set<string>
}

// A festival to celebrate: what it needs loaded before it starts, the music it's played
// to, the colour its controls are picked out in, if not gold, and how it's played
type Festival = {
  textures: string[]
  music: string[]
  images: string[]
  theme?: Theme
  play: (stage: Stage) => Promise<void>
}

// What each tool brings: its bar (and whatever it drags from it), shown while the tool
// is the one picked, and optionally a claim on presses on the scenery, e.g. to draw
type ToolControls = Layout & {
  container: Container
  setHudShown: (shown: boolean) => void
  pressHandler?: (at: PointData, e: FederatedPointerEvent) => boolean
  // What to take first from its bar, to show someone new to it
  firstSlot?: () => Container | undefined
  // Any slot of its bar, by its place along it
  slotAt?: (idx: number) => Container | undefined
  // Told whether it's the tool in use, whether its bar's shown or hidden
  setActive?: (active: boolean) => void
  // Shows, the first time it's used, how it's used, resolving with whether to go on to
  // show what to take first: when it was shown to the end, or couldn't be shown at all,
  // rather than cut short by getting on with it
  demonstrate?: () => Promise<boolean>
}

// The tools whose first step has been shown, kept on the device so each is only shown
// once, whichever festival it's used in
const introducedKey = "diwali-introduced-tools"
const introduced = (() => {
  try {
    return new Set<string>(JSON.parse(localStorage.getItem(introducedKey) ?? "[]"))
  } catch {
    return new Set<string>()
  }
})()
const rememberIntroduced = (name: string) => {
  introduced.add(name)
  try {
    localStorage.setItem(introducedKey, JSON.stringify([...introduced]))
  } catch {
    // Shown again next time, then
  }
}
// How often, and for how long, to try showing a tool's first step, until its bar's slid
// in and can be used
const introduceEvery = 250
const introduceFor = 5000
// How long the name of a tool picked from the rail shows beside it
const toolNameShown = 1500
// How long after a tool's picked the first time to show how it's used, once its bar's in
const demonstrateAfter = 700

// The street on a festival's night: the player's own house on it, to decorate, picked the
// first time, with a line under the picker on what to do, and after that kept, until
// another's picked from the settings; the settings; and the street itself, dark but for
// what's lit, with its road and the city behind, as Diwali has it or as the festival's own
// look of it has it drawn. Nothing, if the street couldn't be loaded, as without it there's
// nowhere to put anything
const createStreet = async ({app, audio, locale, screens, failed}: Stage, housePickerHint: string, picked: StreetLook = streetLook) => {
  const homeName = savedHouse() ?? await showHousePicker(housePickerHint, picked)
  // The player's own house bare, if the look's are drawn decorated
  const look: StreetLook = picked.bareHouses
    ? {...picked, houses: {...picked.houses, [homeName]: picked.bareHouses[homeName]}}
    : picked
  // Beside the speaker, the language, named, to pick another, and the settings
  const settings = createSettings(audio, locale)
  const house = textButton(look.names?.[homeName] ?? LL.houses[homeName]())
  house.addEventListener("click", () => {
    // Picked again as the game starts again, with the house as it is then
    forgetHouse()
    window.location.reload()
  })
  settings.addRow(LL.settings.house(), house)

  // Only Diwali's street is loaded up front, so a look of the festival's own is loaded
  // now, over the loader again, and Diwali's let go of, as it isn't drawn
  const needed = lookAssets(look)
  if (look !== streetLook) {
    const loader = createLoader(app)
    app.stage.addChild(loader.container)
    screens.push(loader)
    addBackgroundAssets(look)
    const missing = await loadAssets({textures: needed, images: []}, progress => loader.setProgress(progress))
    missing.forEach(url => failed.add(url))
    screens.splice(screens.indexOf(loader), 1)
    loader.destroy()
    Assets.unload(backgroundAssets.filter(url => !needed.includes(url))).catch(error => console.error("Couldn't let go of Diwali's street", error))
  }
  if (needed.some(url => failed.has(url))) {
    return undefined
  }
  const background = createBackground(app, look)
  // Before anything's put in the scene, as only the player's house can be decorated
  background.setHome(street.findIndex(({name}) => name === homeName))
  app.stage.addChild(background.container)
  screens.push(background)
  // It's night: the porch is dark, lit only by what's lit on it
  const lighting = createLighting(app, background, look.night)
  lighting.setNight(1)
  // The houses drawn again sharp, close up, wherever the camera settles
  createHouseDetail(app, background, lighting)
  // The road along the front of the street, with its lamps
  createRoad(background, lighting)
  // Lights in the city's windows, glowing through the night and now and then switched
  createSkyline(app, background, lighting).catch(error => console.error("Couldn't light the skyline", error))
  return {
    settings,
    background,
    lighting,
    // Whether every one of some assets loaded
    loaded: (urls: string[]) => urls.every(url => !failed.has(url)),
  }
}

type Street = NonNullable<Awaited<ReturnType<typeof createStreet>>>

// What a guided first run's handed, to point out and use the rail and the bars
type GuideHelpers<Tool extends string> = {
  selected: () => Tool
  select: (tool: Tool) => void
  railButton: (tool: Tool) => Container | undefined
  slot: (tool: Tool, idx: number) => Container | undefined
  // Counts a tool's first step as shown, so it isn't shown again
  rememberIntroduced: (name: string) => void
}

// A festival's guided first run, gone through the first time, after how to zoom, and
// again from the settings, under a title, with a button labelled to replay it. Its name's
// what it's remembered as once it's been through. Whether it's going on, so nothing else
// asks for attention while it is
type Guide<Tool extends string> = {
  name: string
  title: () => string
  replay: () => string
  run: (helpers: GuideHelpers<Tool>) => Promise<void>
  isRunning: () => boolean
}

// The tools down the side, each with its bar of things to use along the bottom, shown
// while it's the one picked, and the zoom and camera buttons, the eye that hides the
// bars, and the keys that do the same. The first time a tool's used, what to take first
// is shown; the very first time, how to zoom, then the festival's guided first run, if it
// has one. What's placed in the scene stays there, and can be picked up again, whichever
// tool is picked
const startTools = <Tool extends string>(
  {app, screens, portraitWarning}: Stage,
  {settings, background}: Street,
  tools: RailItem<Tool>[],
  controls: Partial<Record<Tool, ToolControls>>,
  loaded: (urls: string[]) => boolean,
  guide?: Guide<Tool>,
) => {
  const available = tools.filter(tool => controls[tool.name] && loaded([tool.icon]))
  let selected = available[0].name
  // Only the picked tool's bar shows, unless the bars have been hidden with the eye
  const showBars = () => (Object.entries(controls) as [Tool, ToolControls][]).forEach(([name, control]) =>
    control.setHudShown(name === selected && hudToggle.isShown()))
  const select = (tool: Tool, picked = true, introducing = true) => {
    selected = tool
    showBars()
    ;(Object.entries(controls) as [Tool, ToolControls][]).forEach(([name, control]) => control.setActive?.(name === tool))
    // The tool still draws or hangs things with whatever was last picked from its bar
    background.setPressHandler(controls[tool]?.pressHandler)
    if (introducing) {
      introduce(tool, picked)
    }
  }
  // The first time a tool's used, what to take first from its bar, and what to do with
  // it, is shown beside it until the next press, as there's no hovering to find out on
  // a touch screen. After that, picking it from the rail shows its name for a moment
  let introducing = 0
  const introduce = (tool: Tool, picked: boolean) => {
    const slot = controls[tool]?.firstSlot?.()
    const demonstrate = controls[tool]?.demonstrate
    if (slot && demonstrate && !introduced.has(`${tool}-shown`)) {
      // Shown how first, once its bar's slid in, then what to take first, unless it was
      // cut short by getting on with it
      const attempt = ++introducing
      setTimeout(() => {
        if (attempt !== introducing || selected !== tool || !hudToggle.isShown()) {
          return
        }
        rememberIntroduced(`${tool}-shown`)
        demonstrate().then(completed => {
          if (completed && attempt === introducing) {
            introduce(tool, false)
          } else {
            rememberIntroduced(tool)
          }
        })
      }, demonstrateAfter)
    } else if (slot && !introduced.has(tool)) {
      const startedAt = performance.now()
      // Only the latest try goes on, so picking the tool again doesn't leave two
      const attempt = ++introducing
      const tryShowing = () => {
        if (attempt !== introducing || introduced.has(tool) || selected !== tool || !hudToggle.isShown()
          || performance.now() - startedAt > introduceFor) {
          return
        }
        if (!showTooltipOf(slot, undefined, {pin: true})) {
          setTimeout(tryShowing, introduceEvery)
          return
        }
        // Only once it's been shown, so one missed, as with the bar hidden, is shown
        // the next time the tool's picked
        rememberIntroduced(tool)
      }
      setTimeout(tryShowing, introduceEvery)
    } else if (picked) {
      const button = rail.buttonFor(tool)
      if (button) {
        showTooltipOf(button, undefined, {hideAfter: toolNameShown})
      }
    }
  }
  // A photo of the scene to share, taken with the camera button under the zoom buttons
  const camera = createScreenshotButton(app, background.container, buttonRadius)
  addTooltip(camera, () => ({title: LL.screenshot.take()}), {outline: false})
  const zoomControls = createZoomControls(app, background, [camera])
  const rail = createSideRail(app, available, select)
  const hudToggle = createHudToggle(app, showBars)
  app.stage.addChild(zoomControls.container, rail.container, hudToggle.container)
  screens.push(zoomControls, rail, hudToggle)
  // Above the rail and zoom buttons, so whatever's dragged from a bar is never hidden
  Object.values<ToolControls | undefined>(controls).forEach(control => {
    if (control) {
      app.stage.addChild(control.container)
      screens.push(control)
    }
  })
  select(selected, false, false)
  // The first time, how to zoom is shown first, then the first tool's first step, or the
  // guided first run. Not while the scene's covered by the notice to turn the phone
  // sideways, nor counted as seen until it's shown
  const showZoomTutorialOnceSeen = () => {
    const portrait = window.matchMedia("(orientation: portrait)")
    if (portrait.matches) {
      portrait.addEventListener("change", showZoomTutorialOnceLaidOut, {once: true})
      return
    }
    rememberIntroduced("zoom")
    showZoomTutorial(background, zoomControls.zoomIn, zoomControls.zoomOut).then(firstRun)
  }
  // Turned sideways, once the window's landscape and the scene's been laid out for it, a
  // frame after the resize, so the camera's zoom it puts back after is the landscape one
  const showZoomTutorialOnceLaidOut = () => {
    const waitFrames = (frames: number) => requestAnimationFrame(() => {
      if (window.innerWidth < window.innerHeight) {
        waitFrames(2)
      } else if (frames > 1) {
        waitFrames(frames - 1)
      } else {
        showZoomTutorialOnceSeen()
      }
    })
    waitFrames(2)
  }
  const runGuide = guide && (() => guide.run({
    selected: () => selected,
    select: tool => rail.select(tool),
    railButton: tool => rail.buttonFor(tool),
    slot: (tool, idx) => controls[tool]?.slotAt?.(idx),
    rememberIntroduced,
  }).then(() => rememberIntroduced(guide.name)))
  const firstRun = () => guide && runGuide && !introduced.has(guide.name) ? runGuide() : introduce(selected, false)
  if (guide && runGuide) {
    const replay = textButton(guide.replay())
    replay.addEventListener("click", () => {
      settings.hide()
      void runGuide()
    })
    settings.addRow(guide.title(), replay)
  }
  // In the Android app, rating it in its store, from the settings, and now and then asked
  createRating(settings, () => guide?.isRunning() ?? false)
  if (!introduced.has("zoom")) {
    showZoomTutorialOnceSeen()
  } else {
    firstRun()
  }

  window.addEventListener("keydown", e => {
    // Don't let the keyboard drive anything while it's hidden behind the warning
    // or the language picker or settings
    if (e.ctrlKey || e.metaKey || e.altKey || portraitWarning.isShown() || isLanguagePickerOpen() || isSettingsOpen()) {
      return
    }
    if (e.key === "+" || e.key === "=") {
      background.zoomBy(background.zoomStep)
    } else if (e.key === "-" || e.key === "_") {
      background.zoomBy(1 / background.zoomStep)
    } else if (e.key === "h" || e.key === "H") {
      hudToggle.toggle()
    } else if (/^[1-9]$/.test(e.key) && available[Number(e.key) - 1]) {
      // Number keys pick tools in the rail's order
      rail.select(available[Number(e.key) - 1].name)
    }
  })
}

export {createStreet, startTools}
export type {Festival, Guide, Stage, Street, ToolControls}
