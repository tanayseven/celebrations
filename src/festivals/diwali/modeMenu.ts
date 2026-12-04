import {showChoiceMenu} from "../../core/choiceMenu"
import {LL} from "../../core/locale"

// How Diwali's celebrated: decorating freely, or recording a video greeting to send
// someone
type Mode = "free" | "greeting"

const freePlayUrl = "sprites/icons/diya.svg"
const greetingUrl = "sprites/icons/greeting.svg"

// Shown every time Diwali's picked: free play, or a video greeting. Resolves with the one
// picked
const showModeMenu = () => showChoiceMenu<Mode>(LL.modeMenu.heading(), [
  {key: "free", icon: freePlayUrl, name: LL.modeMenu.freePlay(), about: LL.modeMenu.freePlayAbout()},
  {key: "greeting", icon: greetingUrl, name: LL.modeMenu.greeting(), about: LL.modeMenu.greetingAbout()},
])

export {freePlayUrl, greetingUrl, showModeMenu}
export type {Mode}
