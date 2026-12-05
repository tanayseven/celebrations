// Opens the game as each of the website's sites in headless Chromium, and checks that
// christmas.tanay.tech and diwali.tanay.tech go straight into their festival after the
// splashes, while celebrations.tanay.tech asks which.
//
//   npm run test:e2e
//
// Chromium is told those hostnames are this machine, so the dev server answers for them
import assert from "node:assert/strict"
import {after, before, test} from "node:test"
import {fileURLToPath} from "node:url"
import {chromium, devices} from "playwright-core"
import {createServer} from "vite"

const root = fileURLToPath(new URL("../../", import.meta.url))
const port = 4180
const screen = {width: 844, height: 390}
const phone = {...devices["Pixel 7 landscape"], viewport: screen, screen}
const sites = ["diwali.tanay.tech", "christmas.tanay.tech", "celebrations.tanay.tech"]

let server
let browser

before(async () => {
  // A dependency cache of its own: node --test runs the test files at once, and dev servers
  // sharing node_modules/.vite can trip over each other renaming it (ENOTEMPTY)
  server = await createServer({
    root,
    cacheDir: "node_modules/.vite-festival-sites",
    server: {host: "127.0.0.1", port, strictPort: true, allowedHosts: sites},
    logLevel: "error",
  })
  await server.listen()
  browser = await chromium.launch({
    headless: !process.env.HEADFUL,
    args: ["--mute-audio", `--host-resolver-rules=${sites.map(site => `MAP ${site} 127.0.0.1`).join(", ")}`],
    ...process.env.PLAYWRIGHT_CHROMIUM ? {executablePath: process.env.PLAYWRIGHT_CHROMIUM} : {},
  })
})

after(async () => {
  await browser?.close()
  await server?.close()
})

// The site's game in English, past the splashes, to the first thing it asks
const open = async site => {
  const context = await browser.newContext(phone)
  await context.addInitScript(() => {
    localStorage.setItem("diwali-audio", JSON.stringify({volume: 0.5, muted: true}))
  })
  const page = await context.newPage()
  const errors = []
  page.on("pageerror", error => errors.push(error.message))
  await page.goto(`http://${site}:${port}/`)
  await page.getByRole("button", {name: "English"}).tap()
  for (const text of ["flashing and twinkling lights", "stereo sound system"]) {
    await page.getByText(text).waitFor({timeout: 60000})
    await page.waitForTimeout(900)
    await page.touchscreen.tap(screen.width / 2, screen.height / 2)
  }
  return {page, errors, close: () => context.close()}
}

const festivalMenu = "What are you celebrating?"

test("christmas.tanay.tech goes straight into Christmas", async () => {
  const {page, errors, close} = await open("christmas.tanay.tech")
  const picker = page.getByRole("dialog", {name: "Pick your house"})
  await picker.waitFor({timeout: 10000})
  assert.match(await picker.innerText(), /Decorate it for Christmas/)
  assert.equal(await page.getByRole("dialog", {name: festivalMenu}).count(), 0)
  assert.deepEqual(errors, [])
  await close()
})

test("diwali.tanay.tech goes straight into Diwali", async () => {
  const {page, errors, close} = await open("diwali.tanay.tech")
  await page.getByRole("dialog", {name: "How will you celebrate?"}).waitFor({timeout: 10000})
  assert.equal(await page.getByRole("dialog", {name: festivalMenu}).count(), 0)
  assert.deepEqual(errors, [])
  await close()
})

test("celebrations.tanay.tech asks which festival", async () => {
  const {page, errors, close} = await open("celebrations.tanay.tech")
  const festivals = page.getByRole("dialog", {name: festivalMenu})
  await festivals.waitFor({timeout: 10000})
  assert.equal(await festivals.getByRole("button", {name: "Diwali"}).count(), 1)
  assert.equal(await festivals.getByRole("button", {name: "Christmas"}).count(), 1)
  assert.deepEqual(errors, [])
  await close()
})
