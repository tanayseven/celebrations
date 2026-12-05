// Which festival each of the website's sites opens straight into, after the splashes,
// and which ask: src/siteFestival.ts, which src/main.ts goes by
//
//   npm run test:e2e
import assert from "node:assert/strict"
import {test} from "node:test"
import {siteFestival} from "../../src/siteFestival.ts"

test("christmas.tanay.tech, and xmas.tanay.tech, open straight into Christmas", () => {
  assert.equal(siteFestival("christmas.tanay.tech"), "christmas")
  assert.equal(siteFestival("xmas.tanay.tech"), "christmas")
})

test("diwali.tanay.tech opens straight into Diwali", () => {
  assert.equal(siteFestival("diwali.tanay.tech"), "diwali")
})

test("celebrations.tanay.tech, the apps, itch.io and the dev server ask which", () => {
  for (const hostname of ["celebrations.tanay.tech", "localhost", "wails.localhost", "html-classic.itch.zone", "", "constructor", "toString"]) {
    assert.equal(siteFestival(hostname), undefined, hostname)
  }
})
