// Celebrates Christmas in headless Chromium as a phone held sideways, with touch, and
// checks that it's offered beside Diwali after the splashes, that the house picker says
// what to do for Christmas and offers the European street's houses, by the names on their
// signs, that the bar's tree says what it is and how it's put up, and
// that a tree put on the porch, and a star put on top of it, show there.
//
//   npm run test:e2e
//
// What's put up is looked for by its colours on the screen: the tree's green, and the
// star's gold, over the night
import assert from "node:assert/strict"
import {after, before, test} from "node:test"
import {fileURLToPath} from "node:url"
import {chromium, devices} from "playwright-core"
import {createServer} from "vite"

const root = fileURLToPath(new URL("../../", import.meta.url))
const port = 4179
const screen = {width: 844, height: 390}
const phone = {...devices["Pixel 7 landscape"], viewport: screen, screen}
const muted = {volume: 0.5, muted: true}
// Where the bar's slots are, and the porch in front of the door, in CSS pixels, as in
// scripts/test/touch-hand.test.mjs
const slot = index => ({x: 125 + 66 * index, y: 300})
const porch = {x: 450, y: 225}
// The top of a tree put there, where its star goes, and a point on its branches
const treeTop = {x: 450, y: 12}
const branches = {x: 450, y: 110}

let server
let browser
let page
let touchscreen
const errors = []

before(async () => {
  server = await createServer({root, server: {port, strictPort: true}, logLevel: "error"})
  await server.listen()
  browser = await chromium.launch({
    headless: !process.env.HEADFUL,
    args: ["--mute-audio"],
    ...process.env.PLAYWRIGHT_CHROMIUM ? {executablePath: process.env.PLAYWRIGHT_CHROMIUM} : {},
  })
  const context = await browser.newContext(phone)
  await context.addInitScript(settings => {
    localStorage.setItem("diwali-audio", JSON.stringify(settings))
    // How to zoom, and the tools' first steps, as seen already, so nothing covers the porch
    localStorage.setItem("diwali-introduced-tools", JSON.stringify(["zoom", "ornaments", "decorate"]))
  }, muted)
  page = await context.newPage()
  touchscreen = await context.newCDPSession(page)
  page.on("pageerror", error => errors.push(error.message))
  // Close up on the porch, where it puts things, as the other tests start
  await page.goto(`http://localhost:${port}/?start=porch`)
  await page.getByRole("button", {name: "English"}).tap()
  for (const text of ["flashing and twinkling lights", "stereo sound system"]) {
    await page.getByText(text).waitFor({timeout: 60000})
    await page.waitForTimeout(900)
    await page.touchscreen.tap(screen.width / 2, screen.height / 2)
  }
})

after(async () => {
  await browser?.close()
  await server?.close()
})

// How much of a square round a point is a colour, by a test of its red, green and blue
const share = async (at, size, matches) => {
  const shot = await page.screenshot({clip: {x: at.x - size / 2, y: at.y - size / 2, width: size, height: size}})
  return page.evaluate(async ({png, test}) => {
    const image = new Image()
    image.src = `data:image/png;base64,${png}`
    await image.decode()
    const canvas = document.createElement("canvas")
    canvas.width = image.width
    canvas.height = image.height
    const context = canvas.getContext("2d")
    context.drawImage(image, 0, 0)
    const {data} = context.getImageData(0, 0, canvas.width, canvas.height)
    const matches = new Function("r", "g", "b", `return ${test}`)
    let count = 0
    for (let i = 0; i < data.length; i += 4) {
      if (matches(data[i], data[i + 1], data[i + 2])) {
        count += 1
      }
    }
    return count / (canvas.width * canvas.height)
  }, {png: shot.toString("base64"), test: matches})
}
// The tree's needles, and the star's gold
const green = "g > 60 && g > r * 1.4 && g > b * 1.3"
const gold = "r > 200 && g > 170 && b < 120"

test("Christmas is offered beside Diwali, and its house picker offers the European street's houses to decorate", async () => {
  const festivals = page.getByRole("dialog", {name: "What are you celebrating?"})
  await festivals.waitFor({timeout: 10000})
  await page.waitForFunction(() => getComputedStyle(document.querySelector("[aria-label='What are you celebrating?']")).opacity === "1")
  await festivals.getByRole("button", {name: "Christmas"}).tap()
  const picker = page.getByRole("dialog", {name: "Pick your house"})
  await picker.waitFor({timeout: 10000})
  assert.match(await picker.innerText(), /Decorate it for Christmas/)
  const names = await picker.getByRole("button").evaluateAll(cards => cards.map(card => card.getAttribute("aria-label")))
  assert.deepEqual(names, ["Rose Cottage", "Maison Noël", "Tannenhof", "Villa Stella", "Huize Hulst", "Haus Edelweiss"])
  await page.waitForFunction(() => getComputedStyle(document.querySelector("[aria-label='Pick your house']")).opacity === "1")
  await page.waitForTimeout(500)
  await picker.getByRole("button", {name: "Tannenhof"}).tap()
  await picker.waitFor({state: "hidden", timeout: 10000})
  await page.waitForTimeout(2000)
})

test("a finger held on the bar's tree says what it is and how it's put up", async () => {
  await touchscreen.send("Input.dispatchTouchEvent", {type: "touchStart", touchPoints: [slot(0)]})
  const said = await page.getByText("Tap the porch to put it there").waitFor({timeout: 10000}).then(() => true, () => false)
  await touchscreen.send("Input.dispatchTouchEvent", {type: "touchEnd", touchPoints: []})
  assert.ok(said, "the tree's tooltip shows while the finger's held on it")
})

test("a tree tapped onto the porch stands there, and a star tapped onto it goes on top", async () => {
  const before = await share(porch, 60, green)
  await page.touchscreen.tap(slot(0).x, slot(0).y)
  await page.waitForTimeout(300)
  await page.touchscreen.tap(porch.x, porch.y)
  let tree = 0
  for (let tries = 0; tries < 20 && tree < 0.3; tries++) {
    await page.waitForTimeout(250)
    tree = await share({x: porch.x, y: porch.y - 60}, 40, green)
  }
  assert.ok(tree >= 0.3 && before < 0.1, `the tree's green where it's put (${before} before, ${tree} after)`)
  const noStar = await share(treeTop, 16, gold)
  await page.touchscreen.tap(slot(1).x, slot(1).y)
  await page.waitForTimeout(300)
  await page.touchscreen.tap(branches.x, branches.y)
  let star = 0
  for (let tries = 0; tries < 20 && star < noStar + 0.2; tries++) {
    await page.waitForTimeout(250)
    star = await share(treeTop, 16, gold)
  }
  // The lit doorway behind the top of the tree is gold too, so a good deal more of it
  assert.ok(star >= noStar + 0.2, `the star's gold on top of the tree (${noStar} before, ${star} after)`)
  assert.deepEqual(errors, [])
})
