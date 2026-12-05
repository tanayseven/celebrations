// The sites for one festival open straight into it, without asking: christmas.tanay.tech
// (and xmas.tanay.tech, which redirects there) and diwali.tanay.tech. Anywhere else,
// celebrations.tanay.tech, the Android and desktop apps, itch.io and the dev server,
// asks which. Kept apart from main.ts, with nothing to import, so the tests can load it
const siteFestivals: Record<string, "diwali" | "christmas"> = {
  "diwali.tanay.tech": "diwali",
  "christmas.tanay.tech": "christmas",
  "xmas.tanay.tech": "christmas",
}

// The festival the site at this hostname is for, if it's for only one
const siteFestival = (hostname: string): "diwali" | "christmas" | undefined =>
  Object.hasOwn(siteFestivals, hostname) ? siteFestivals[hostname] : undefined

export {siteFestival}
