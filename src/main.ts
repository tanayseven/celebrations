import {createApp, loadFont} from "./core/app"
import {createAudioControl} from "./core/audioControl"
import {addBackgroundAssets, backgroundAssets} from "./core/background"
import {showChoiceMenu} from "./core/choiceMenu"
import {createFooter} from "./core/footer"
import {showLanguagePicker} from "./core/languagePicker"
import {createLoader, loadAssets} from "./core/loader"
import {LL, loadLocale, preferredLocale, savedLocale} from "./core/locale"
import {createPortraitWarning} from "./core/portraitWarning"
import type {Festival, Stage} from "./core/scene"
import {showSoundSplash, showSplashWarning} from "./core/splashWarning"
import {setTheme} from "./core/theme"
import {siteFestival} from "./siteFestival"
import {handAssets} from "./core/touchMarker"
import {christmas} from "./festivals/christmas"
import {diwali} from "./festivals/diwali"

// Every festival there is to celebrate, each with the picture it's shown with on the menu
const festivals = {diwali, christmas} satisfies Record<string, Festival>
type FestivalName = keyof typeof festivals
const festivalIcons: Record<FestivalName, string> = {
  diwali: "sprites/icons/diya.svg",
  christmas: "sprites/icons/christmas-tree.svg",
}

const main = async () => {
  const app = await createApp()
  // Everything after shows text, so the language comes first
  // Picked only on the first visit; after that, the one picked is used straight away,
  // and the globe button opens the picker again
  const locale = savedLocale() ?? await showLanguagePicker(preferredLocale())
  await loadLocale(locale)
  // Only now is it known which script the text is in, so which font it needs
  await loadFont(LL.title())
  const portraitWarning = createPortraitWarning()
  // Available on every screen, from the loader on, though there's no music until a
  // festival's opened
  const audio = createAudioControl()
  // The site's festival, or the one the link asked for, if either, whose music is
  // loaded with everything else, to start the moment it's opened
  const chosen = siteFestival(window.location.hostname, window.location.search)
  // In its colours from the start, if it's known already
  if (chosen) {
    setTheme(festivals[chosen].theme)
  }
  // Whatever is on screen right now, laid out again whenever the window changes size
  const screens: Stage["screens"] = []

  window.addEventListener("resize", () => {
    // resizeTo updates the renderer on the next frame, so lay out after it
    requestAnimationFrame(() => screens.forEach(screen => screen.layout()))
  })

  // Everything every festival needs, loaded up front, so the festival picked starts
  // straight away
  const loader = createLoader(app)
  app.stage.addChild(loader.container)
  screens.push(loader)
  addBackgroundAssets()
  const all = Object.values(festivals)
  const failed = await loadAssets({
    textures: [...new Set([...backgroundAssets, ...handAssets, ...all.flatMap(festival => festival.textures)])],
    images: [...new Set([
      "sprites/caution-mark.svg", "sprites/caution-flasher.svg", "sprites/headphones.svg",
      ...Object.values(festivalIcons), ...all.flatMap(festival => festival.images),
    ])],
    // Enough of the festival's first track to start its music without a wait
    others: chosen ? [{url: festivals[chosen].music[0], load: audio.load(festivals[chosen].music)}] : [],
  }, progress => loader.setProgress(progress))
  loader.destroy()
  screens.length = 0
  // Who made it, with the privacy policy, shown only over the splashes
  const footer = createFooter()
  await showSplashWarning()
  await showSoundSplash()
  // Fading away as the festival picker comes in, without holding it up
  void footer.remove()
  // Which festival to celebrate: the site's own, or the one the link asked for, or else
  // picked every time
  const picked = chosen ?? await showChoiceMenu<FestivalName>(LL.festivals.heading(), [
    {key: "diwali", icon: festivalIcons.diwali, name: LL.festivals.diwali(), about: LL.festivals.diwaliAbout()},
    {key: "christmas", icon: festivalIcons.christmas, name: LL.festivals.christmas(), about: LL.festivals.christmasAbout()},
  ])
  setTheme(festivals[picked].theme)
  audio.playTracks(festivals[picked].music)
  await festivals[picked].play({app, audio, locale, portraitWarning, screens, failed})
}

main()
