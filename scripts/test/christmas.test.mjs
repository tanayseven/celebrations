// Celebrates Christmas in headless Chromium as a phone held sideways, with touch, and
// checks that it's offered beside Diwali after the splashes, that the house picker says
// what to do for Christmas and offers the European street's houses, by the names on their
// signs, that the bar's tree says what it is and how it's put up, that a tree dragged
// onto the porch, and a star dragged onto it, show there, and that its lights dragged
// onto it light it up; that Santa dragged onto the porch stands there; and that a
// snowman and a crib are each built a step at a time, their parts refused out of order.
//
//   npm run test:e2e
//
// What's put up is looked for by its colours on the screen: the tree's green, and the
// star's gold, over the night, or by how much of the screen it changes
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
// The rail's buttons down the left: the tree, the fairy lights, the outdoor decorations,
// the snowman and the crib, shrunk to fit the screen's height
const rail = {
  ornaments: {x: 51, y: 43}, decorate: {x: 51, y: 110}, outdoor: {x: 51, y: 177}, snowman: {x: 51, y: 244}, crib: {x: 51, y: 311},
}
// A finger dragging something shows it this far above and to the left of it, as
// src/core/touchMarker.ts does
const lift = 64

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
  await page.goto(`http://localhost:${port}/?start=porch&guests=off`)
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

// A finger dragging from one point to another, so what it drags is shown, and let go,
// at the other
const touchDrag = async (from, to) => {
  const end = {x: to.x + lift, y: to.y + lift}
  await touchscreen.send("Input.dispatchTouchEvent", {type: "touchStart", touchPoints: [from]})
  for (let step = 1; step <= 12; step++) {
    await touchscreen.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{x: from.x + (end.x - from.x) * step / 12, y: from.y + (end.y - from.y) * step / 12}],
    })
    await page.waitForTimeout(20)
  }
  await page.waitForTimeout(100)
  await touchscreen.send("Input.dispatchTouchEvent", {type: "touchEnd", touchPoints: []})
  await page.waitForTimeout(400)
}

// Picks a tool from the rail, and waits for its bar to slide in
const pickTool = async at => {
  await page.touchscreen.tap(at.x, at.y)
  await page.waitForTimeout(900)
}

// A square round a point, as it's drawn now, to see how much of it changes
const pixelsAt = async (at, size) => {
  const shot = await page.screenshot({clip: {x: at.x - size / 2, y: at.y - size / 2, width: size, height: size}})
  return shot.toString("base64")
}
// How much of a square changed since it was drawn before, by more than snow drifting
// over it would
const changedSince = (before, at, size) => pixelsAt(at, size).then(after => page.evaluate(async ({before, after}) => {
  const data = async png => {
    const image = new Image()
    image.src = `data:image/png;base64,${png}`
    await image.decode()
    const canvas = document.createElement("canvas")
    canvas.width = image.width
    canvas.height = image.height
    const context = canvas.getContext("2d")
    context.drawImage(image, 0, 0)
    return context.getImageData(0, 0, canvas.width, canvas.height).data
  }
  const [a, b] = [await data(before), await data(after)]
  let count = 0
  for (let i = 0; i < a.length; i += 4) {
    if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 60) {
      count += 1
    }
  }
  return count / (a.length / 4)
}, {before, after}))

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
// The tree's needles, dark by night until it's lit, and the star's gold
const green = "g > 30 && g > r * 1.5 && g > b * 1.1"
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
  const said = await page.getByText("Drag it onto the porch").waitFor({timeout: 10000}).then(() => true, () => false)
  await touchscreen.send("Input.dispatchTouchEvent", {type: "touchEnd", touchPoints: []})
  assert.ok(said, "the tree's tooltip shows while the finger's held on it")
})

test("a tree dragged onto the porch stands there, and a star dragged onto it goes on top", async () => {
  const before = await share(porch, 60, green)
  await touchDrag(slot(0), porch)
  let tree = 0
  for (let tries = 0; tries < 20 && tree < 0.3; tries++) {
    await page.waitForTimeout(250)
    tree = await share({x: porch.x, y: porch.y - 60}, 40, green)
  }
  assert.ok(tree >= 0.3 && before < 0.1, `the tree's green where it's put (${before} before, ${tree} after)`)
  const noStar = await share(treeTop, 16, gold)
  await touchDrag(slot(1), branches)
  let star = 0
  for (let tries = 0; tries < 20 && star < noStar + 0.2; tries++) {
    await page.waitForTimeout(250)
    star = await share(treeTop, 16, gold)
  }
  // The lit doorway behind the top of the tree is gold too, so a good deal more of it
  assert.ok(star >= noStar + 0.2, `the star's gold on top of the tree (${noStar} before, ${star} after)`)
  assert.deepEqual(errors, [])
})

test("a tree's put up unlit, and its lights dragged onto it light it up", async () => {
  const around = {x: porch.x, y: porch.y - 70}
  const unlit = await pixelsAt(around, 90)
  await touchDrag(slot(5), branches)
  await page.waitForTimeout(500)
  const lit = await changedSince(unlit, around, 90)
  assert.ok(lit > 0.3, `the tree's lit up round it (${lit} of it changed)`)
  assert.deepEqual(errors, [])
})

test("Santa dragged onto the porch stands there", async () => {
  await pickTool(rail.outdoor)
  const spot = {x: 640, y: 225}
  const before = await pixelsAt({x: spot.x, y: spot.y - 40}, 40)
  await touchDrag(slot(2), spot)
  const santa = await changedSince(before, {x: spot.x, y: spot.y - 40}, 40)
  assert.ok(santa > 0.4, `Santa's where he's put (${santa} of it changed)`)
  assert.deepEqual(errors, [])
})

test("a snowman's built a step at a time, and a part taken out of order says what comes first", async () => {
  await pickTool(rail.snowman)
  // The hat, before there's a snowman to put it on
  await touchscreen.send("Input.dispatchTouchEvent", {type: "touchStart", touchPoints: [slot(8)]})
  const refused = await page.getByText("Not yet: first, the Big snowball").waitFor({timeout: 10000}).then(() => true, () => false)
  await touchscreen.send("Input.dispatchTouchEvent", {type: "touchEnd", touchPoints: []})
  assert.ok(refused, "the hat says the big snowball comes first")
  await page.waitForTimeout(500)
  // The big snowball, held by its middle, on the right of the porch, and each part
  // after it dragged onto the snowman
  const ball = {x: 740, y: 205}
  const body = {x: ball.x, y: ball.y - 60}
  const empty = await pixelsAt(ball, 40)
  await touchDrag(slot(0), ball)
  const base = await changedSince(empty, ball, 40)
  assert.ok(base > 0.4, `the big snowball's where it's put (${base} of it changed)`)
  const noMiddle = await pixelsAt(body, 30)
  await touchDrag(slot(1), body)
  const middle = await changedSince(noMiddle, body, 30)
  assert.ok(middle > 0.25, `the snowball's on top of the big one (${middle} of it changed)`)
  for (let part = 2; part < 9; part++) {
    await touchDrag(slot(part), body)
  }
  // Finished, the big snowball can be taken again, to build another
  await touchscreen.send("Input.dispatchTouchEvent", {type: "touchStart", touchPoints: [slot(0)]})
  const again = await page.getByText("Drag it onto your porch to start a snowman").waitFor({timeout: 10000}).then(() => true, () => false)
  await touchscreen.send("Input.dispatchTouchEvent", {type: "touchEnd", touchPoints: []})
  assert.ok(again, "the big snowball says to start another")
  assert.deepEqual(errors, [])
})

test("a crib's put together a step at a time, its parts refused out of order", async () => {
  await pickTool(rail.crib)
  // The manger, before there's a stable to put it in
  await touchscreen.send("Input.dispatchTouchEvent", {type: "touchStart", touchPoints: [slot(1)]})
  const refused = await page.getByText("Not yet: first, the Stable").waitFor({timeout: 10000}).then(() => true, () => false)
  await touchscreen.send("Input.dispatchTouchEvent", {type: "touchEnd", touchPoints: []})
  assert.ok(refused, "the manger says the stable comes first")
  await page.waitForTimeout(500)
  // The stable, held by its middle, so it stands on the left of the porch, and each part
  // after it dragged into it
  const stable = {x: 200, y: 150}
  const inside = {x: 200, y: 120}
  const empty = await pixelsAt(inside, 40)
  await touchDrag(slot(0), stable)
  const built = await changedSince(empty, inside, 40)
  assert.ok(built > 0.4, `the stable's where it's put (${built} of it changed)`)
  // The manger, in front of the stable's back wall, below the middle of its floor. The
  // parts after it go in the same way, as the snowman's do
  const manger = {x: 205, y: 208}
  const noManger = await pixelsAt(manger, 20)
  await touchDrag(slot(1), inside)
  const inPlace = await changedSince(noManger, manger, 20)
  assert.ok(inPlace > 0.25, `the manger's in the stable (${inPlace} of it changed)`)
  // And the baby, next, can be taken; Mary, after it, can't yet
  await touchscreen.send("Input.dispatchTouchEvent", {type: "touchStart", touchPoints: [slot(3)]})
  const notYet = await page.getByText("Not yet: first, the Baby Jesus").waitFor({timeout: 10000}).then(() => true, () => false)
  await touchscreen.send("Input.dispatchTouchEvent", {type: "touchEnd", touchPoints: []})
  assert.ok(notYet, "Mary says the baby Jesus comes first")
  assert.deepEqual(errors, [])
})
