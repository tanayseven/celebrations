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

test("a link asking for a festival opens straight into it, but not on another festival's site", () => {
  assert.equal(siteFestival("celebrations.tanay.tech", "?festival=diwali"), "diwali")
  assert.equal(siteFestival("celebrations.tanay.tech", "?festival=christmas"), "christmas")
  assert.equal(siteFestival("localhost", "?start=porch&festival=christmas"), "christmas")
  assert.equal(siteFestival("diwali.tanay.tech", "?festival=christmas"), "diwali")
  for (const search of ["?festival=holi", "?festival=", "?festival=toString", "?other=diwali", ""]) {
    assert.equal(siteFestival("celebrations.tanay.tech", search), undefined, search)
  }
})

test("celebrations.tanay.tech, the apps, itch.io and the dev server ask which", () => {
  for (const hostname of ["celebrations.tanay.tech", "localhost", "wails.localhost", "html-classic.itch.zone", "", "constructor", "toString"]) {
    assert.equal(siteFestival(hostname), undefined, hostname)
  }
})
