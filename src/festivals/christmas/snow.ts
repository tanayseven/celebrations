import {Application, Graphics, Particle, ParticleContainer} from "pixi.js"
import {quality} from "../../core/app"
import type {Background} from "../../core/background"
import type {Lighting} from "../../core/lighting"
import {createShownParticles} from "../../core/shownParticles"
import type {Wind} from "../../core/wind"

// Snow falling over the street all night, drifting on the wind: soft round flakes, some
// nearer and bigger, falling faster, and some further off, smaller and slower
const flakeSize = {min: 1.2, max: 3.4}
const fallSpeed = {min: 14, max: 34}
// How far each sways side to side as it falls, and how quickly
const sway = {reach: 10, speed: {min: 0.6, max: 1.6}}
// How strongly the wind carries them along, a second
const windPull = 0.9
// How many fall at once over a view this many scene units high, and the most there are
// at once
const perHeight = {count: 90, height: 400}
const most = Math.round(260 * quality.particleScale)
// How far outside the view they set off from and are let go at, in scene units
const margin = 20
// White, a little blue by night
const flakeColour = 0xe8eeff

type Flake = {
  particle: Particle
  x: number
  y: number
  vx: number
  fall: number
  size: number
  rate: number
  phase: number
}

const random = (min: number, max: number) => min + (max - min) * Math.random()

const createSnow = (app: Application, background: Background, lighting: Lighting, wind: Wind) => {
  const shape = new Graphics().circle(8, 8, 8).fill({color: 0xffffff, alpha: 0.35}).circle(8, 8, 5).fill(0xffffff)
  const texture = app.renderer.generateTexture({target: shape, resolution: 2})
  shape.destroy()
  const layer = new ParticleContainer({dynamicProperties: {position: true, vertex: true, color: true}})
  layer.eventMode = "none"
  // In front of everything on the street, shining through the night
  layer.zIndex = lighting.aboveNight
  background.decorations.addChild(layer)
  const shown = createShownParticles(layer)
  const flakes: Flake[] = []
  const free: Flake[] = []
  const bgr = ((flakeColour & 0xff) << 16) | (flakeColour & 0xff00) | (flakeColour >> 16)

  // One sets off anywhere along the top of the view, or, to start with, anywhere in it,
  // so it's snowing from the first moment
  const setOff = (anywhere: boolean) => {
    const {view} = background
    const flake = free.pop() ?? {particle: new Particle({texture, anchorX: 0.5, anchorY: 0.5}), x: 0, y: 0, vx: 0, fall: 0, size: 0, rate: 0, phase: 0}
    const near = Math.random()
    flake.size = flakeSize.min + (flakeSize.max - flakeSize.min) * near ** 1.5
    flake.fall = fallSpeed.min + (fallSpeed.max - fallSpeed.min) * near
    flake.x = random(view.left - margin, view.right + margin)
    flake.y = anywhere ? random(view.top, view.bottom) : view.top - margin
    flake.vx = 0
    flake.rate = random(sway.speed.min, sway.speed.max)
    flake.phase = random(0, Math.PI * 2)
    flake.particle.color = bgr + (Math.round(160 + 95 * near) << 24)
    flakes.push(flake)
  }

  let started = false
  let owed = 0
  const tick = () => {
    const dt = Math.min(0.1, app.ticker.deltaMS / 1000)
    const {view} = background
    // As many falling as suit how much of the street's on screen, set off at the rate
    // they fall through it
    const wanted = Math.min(most, Math.round(perHeight.count * (view.bottom - view.top) / perHeight.height * quality.particleScale))
    if (!started) {
      started = true
      for (let k = 0; k < wanted; k++) {
        setOff(true)
      }
    }
    const crossing = (view.bottom - view.top + margin * 2) / ((fallSpeed.min + fallSpeed.max) / 2)
    owed += wanted / crossing * dt
    for (; owed >= 1; owed--) {
      if (flakes.length < wanted) {
        setOff(false)
      }
    }
    for (let idx = flakes.length - 1; idx >= 0; idx--) {
      const flake = flakes[idx]
      flake.phase += flake.rate * dt
      flake.vx += (wind.at(flake.x) - flake.vx) * Math.min(1, windPull * dt)
      flake.x += (flake.vx + Math.cos(flake.phase) * sway.reach) * dt
      flake.y += flake.fall * dt
      if (flake.y > view.bottom + margin || !background.inView(flake.x, flake.y, margin * 3)) {
        flakes[idx] = flakes[flakes.length - 1]
        flakes.pop()
        free.push(flake)
        continue
      }
      const {particle} = flake
      particle.x = flake.x
      particle.y = flake.y
      particle.scaleX = particle.scaleY = flake.size * 2 / texture.width
      shown.show(particle)
    }
    shown.draw()
  }
  app.ticker.add(tick)

  return {
    destroy() {
      app.ticker.remove(tick)
      layer.destroy()
      texture.destroy(true)
    },
  }
}

export {createSnow}
