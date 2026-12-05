// The sites for one festival open straight into it, without asking: christmas.tanay.tech
// (and xmas.tanay.tech, which redirects there) and diwali.tanay.tech. So does a link
// asking for one, /play?festival=diwali or ?festival=christmas, as celebrations.tanay.tech's
// home page's buttons are. Anywhere else, celebrations.tanay.tech, the Android and
// desktop apps, itch.io and the dev server, asks which. Kept apart from main.ts, with
// nothing to import, so the tests can load it
const festivals = ["diwali", "christmas"] as const
type Festival = (typeof festivals)[number]

const siteFestivals: Record<string, Festival> = {
  "diwali.tanay.tech": "diwali",
  "christmas.tanay.tech": "christmas",
  "xmas.tanay.tech": "christmas",
}

// The festival to go straight into: the one the site at this hostname is for, if it's for
// only one, or else the one the address's query asks for, if any
const siteFestival = (hostname: string, search = ""): Festival | undefined => {
  if (Object.hasOwn(siteFestivals, hostname)) {
    return siteFestivals[hostname]
  }
  const asked = new URLSearchParams(search).get("festival")
  return festivals.find(festival => festival === asked)
}

export {siteFestival}
