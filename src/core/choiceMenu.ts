import {fontFamily} from "./app"
import {highlightCss as highlight} from "./theme"

const fadeDuration = 400

// One of a menu's big buttons: what it resolves with, a picture, a name and a line on what
// it is
type Choice<Key extends string> = {key: Key, icon: string, name: string, about: string}

// A menu of a few big buttons over the night, under a heading, such as which festival to
// celebrate, or how. It fades in, and taps only count once it has, as a tap meant for the
// screen before, to skip it, can land on it as it does. Resolves with the one picked,
// once it's faded out
const showChoiceMenu = <Key extends string>(heading: string, choices: Choice<Key>[]) => new Promise<Key>(resolve => {
  const overlay = document.createElement("div")
  overlay.setAttribute("role", "dialog")
  overlay.setAttribute("aria-modal", "true")
  overlay.setAttribute("aria-label", heading)
  Object.assign(overlay.style, {
    position: "fixed",
    inset: "0",
    zIndex: "3",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "min(20px, 4vh)",
    padding: "16px",
    boxSizing: "border-box",
    background: "radial-gradient(ellipse at 50% 120%, #4a1d10 0%, transparent 60%), linear-gradient(180deg, #0b1030, #1a1448 60%, #24112e)",
    color: "#ffffff",
    fontFamily,
    textAlign: "center",
    opacity: "0",
    transition: `opacity ${fadeDuration}ms ease-in-out`,
  })
  const title = document.createElement("h1")
  title.textContent = heading
  Object.assign(title.style, {margin: "0", fontSize: "min(48px, 9vh)", fontWeight: "normal", lineHeight: "1.1", color: highlight})
  const row = document.createElement("div")
  Object.assign(row.style, {
    display: "grid",
    gridTemplateColumns: `repeat(${Math.max(2, choices.length)}, minmax(0, 1fr))`,
    gap: "min(20px, 3vw)",
    width: `min(${Math.max(2, choices.length) * 300}px, 100%)`,
  })

  // A big button with a picture, a name and a line on what it is
  const card = ({key, icon, name, about}: Choice<Key>) => {
    const button = document.createElement("button")
    button.type = "button"
    button.setAttribute("aria-label", name)
    Object.assign(button.style, {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "min(8px, 1.5vh)",
      padding: "min(18px, 3.5vh) 12px",
      borderRadius: "18px",
      border: "2px solid #555555",
      background: "rgba(26, 26, 26, 0.85)",
      color: "#ffffff",
      fontFamily,
      cursor: "pointer",
      minWidth: "0",
    })
    const picture = document.createElement("img")
    picture.src = icon
    picture.alt = ""
    Object.assign(picture.style, {width: "min(96px, 20vh)", height: "min(96px, 20vh)", objectFit: "contain"})
    const label = document.createElement("span")
    label.textContent = name
    Object.assign(label.style, {fontSize: "min(28px, 6vh)", lineHeight: "1.1"})
    const line = document.createElement("span")
    line.textContent = about
    Object.assign(line.style, {fontSize: "min(16px, 3.6vh)", lineHeight: "1.3", opacity: "0.85"})
    button.append(picture, label, line)
    const lightUp = (on: boolean) => {
      button.style.borderColor = on ? highlight : "#555555"
      label.style.color = on ? highlight : "#ffffff"
    }
    button.addEventListener("pointerenter", () => lightUp(true))
    button.addEventListener("pointerleave", () => lightUp(false))
    button.addEventListener("focus", () => lightUp(true))
    button.addEventListener("blur", () => lightUp(false))
    button.addEventListener("click", () => {
      // Not a tap meant for the screen before, to skip it, landing here as it fades in
      if (performance.now() < readyAt) {
        return
      }
      button.disabled = true
      overlay.style.opacity = "0"
      setTimeout(() => {
        overlay.remove()
        resolve(key)
      }, fadeDuration)
    })
    return button
  }

  const buttons = choices.map(card)
  row.append(...buttons)
  // Taps only count once it's had time to fade in, timed from now
  const readyAt = performance.now() + fadeDuration
  overlay.append(title, row)
  document.body.appendChild(overlay)
  requestAnimationFrame(() => requestAnimationFrame(() => {
    overlay.style.opacity = "1"
    buttons[0]?.focus()
  }))
})

export {showChoiceMenu}
export type {Choice}
