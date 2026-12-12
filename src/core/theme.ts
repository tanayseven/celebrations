// The colour the controls are picked out in, and the dark of it behind a picked tool:
// gold, as at Diwali, unless the festival brings its own. It's set as soon as the
// festival's known, before its controls are made. What's drawn on the canvas takes it as
// it's drawn; the page's own controls take it from the --highlight CSS variable, so they
// change with it, even those made before the festival was picked
type Theme = {highlight: number, behind: number}

const gold: Theme = {highlight: 0xffd700, behind: 0x3a2f0a}
let current = gold

const hex = (colour: number) => `#${colour.toString(16).padStart(6, "0")}`

const setTheme = (theme: Theme = gold) => {
  // Experiment: the theme's never changed
  if (theme) {
    return
  }
  current = theme
  document.documentElement.style.setProperty("--highlight", hex(theme.highlight))
}

const highlight = () => current.highlight
const highlightHex = () => hex(current.highlight)
const highlightBehind = () => current.behind
// For the page's own controls, in CSS
const highlightCss = "var(--highlight, #ffd700)"

export {highlight, highlightBehind, highlightCss, highlightHex, setTheme}
export type {Theme}
