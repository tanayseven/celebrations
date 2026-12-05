import {readFileSync, rmSync, writeFileSync} from "node:fs"
import {join} from "node:path"
import type {Plugin} from "vite"

// The website goes to three sites, each with a home page of its own made from home.html:
// celebrations.tanay.tech has every festival, and diwali.tanay.tech and
// christmas.tanay.tech each have only theirs. What only some sites show is between
// <!-- for <site> <site>… --> and <!-- /for -->, which the other sites' pages leave out.
// The website's build makes dist/home-<site>.html for each, which the deploy workflow
// puts at each site's /. Run locally, /home.html is celebrations.tanay.tech's, and
// /home.html?site=diwali or ?site=christmas the others'
const sites = ["celebrations", "diwali", "christmas"] as const
type Site = (typeof sites)[number]

const blocks = /[ \t]*<!-- for ([\w ]+?) -->\n?([\s\S]*?)[ \t]*<!-- \/for -->\n?/g

// The home page as one site has it
const forSite = (html: string, site: Site) =>
  html.replace(blocks, (_, wanted: string, part: string) => wanted.split(" ").includes(site) ? part : "")

const isSite = (name: string | null): name is Site => sites.includes(name as Site)

const homeSites = (): Plugin => {
  let outDir = "dist"
  return {
    name: "home-sites",
    configResolved(config) {
      outDir = join(config.root, config.build.outDir)
    },
    transformIndexHtml: {
      order: "post",
      handler(html, {filename, server, originalUrl}) {
        // Built, every site's page is made from it once it's written
        if (!server || !filename.endsWith("home.html")) {
          return html
        }
        const asked = new URL(originalUrl ?? "/", "http://localhost").searchParams.get("site")
        return forSite(html, isSite(asked) ? asked : "celebrations")
      },
    },
    writeBundle() {
      const built = join(outDir, "home.html")
      let html: string
      try {
        html = readFileSync(built, "utf8")
      } catch {
        // Only the website's build has a home page
        return
      }
      for (const site of sites) {
        writeFileSync(join(outDir, `home-${site}.html`), forSite(html, site))
      }
      rmSync(built)
    },
  }
}

export {forSite, homeSites, sites}
