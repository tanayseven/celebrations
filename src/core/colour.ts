import type {Particle} from "pixi.js"

const lerp = (from: number, to: number, t: number) => from + (to - from) * t
const clamp = (value: number) => Math.min(1, Math.max(0, value))

// A colour part of the way from one to another
const mixColour = (from: number, to: number, t: number) => {
  const channel = (shift: number) => Math.round(lerp((from >> shift) & 0xff, (to >> shift) & 0xff, t)) << shift
  return channel(16) | channel(8) | channel(0)
}

// A particle keeps its tint and alpha packed into one number, with the tint's red and
// blue swapped. Setting its tint parses that as a colour each time, which is slow for
// the thousands of sparks a frame, so they're packed here instead
const toBgr = (rgb: number) => ((rgb & 0xff) << 16) | (rgb & 0xff00) | (rgb >> 16)
const paint = (particle: Particle, bgr: number, alpha: number) => {
  particle.color = bgr + ((clamp(alpha) * 255 | 0) << 24)
}

export {mixColour, paint, toBgr}
