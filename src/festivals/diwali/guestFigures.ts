import {Container, Graphics, GraphicsPath} from "pixi.js"
import {beard, black, glasses, grey, look, moustache, shade, tones, white} from "../../core/figure"
import type {HairStyle, Holdable, Look, Outfit, Role, Shape} from "../../core/figure"
import type {Member} from "../../core/guests"
import type {FireworkKind} from "./fireworks"

// What Diwali's families wear, and what they carry about the porch

// Jasmine flowers in the bun, and a bindi
const gajra: Shape[] = [
  {ellipse: [-9.6, -97, 1.2, 1.2], fill: 0xf2f2f2},
  {ellipse: [-7.4, -99, 1, 1], fill: 0xf2f2f2},
]
const bindi: Shape = {ellipse: [9.3, -101.2, 0.9, 0.9], fill: 0xd6203b}

// Someone's look, with jasmine in their hair if it's in a bun
const lookWithGajra: typeof look = (tone, style, colour, outfit, size, extras = []) =>
  look(tone, style, colour, outfit, size, style === "bun" ? [...gajra, ...extras] : extras)

const outfits = {
  // A kurta, a stole over the shoulder, and a dhoti with a coloured border
  dhotiKurta: (kurta: number, stole: number, dhoti: number, border: number): Outfit => ({
    legs: [
      {cloth: shade(dhoti, 0.9), hem: shade(border), sandal: 0x7a4022},
      {cloth: dhoti, hem: border, sandal: 0x8a4b2a},
    ],
    lower: [
      {path: "M-10.5 -52 L11 -52 L10.5 -40 L-10 -40 Z", fill: dhoti},
      {path: "M3 -52 L8 -52 L6.5 -12 L2 -12 Z", fill: border},
    ],
    body: [
      {path: "M-9 -87 Q2 -90 9.5 -86 L12 -42 L-11 -42 Q-12.5 -66 -9 -87 Z", fill: kurta},
      {path: "M-9 -87 Q-12.5 -66 -11 -42 L-6 -42 Q-8 -66 -5.5 -87.5 Z", fill: shade(kurta, 0.87)},
      {path: "M-6 -89 Q2 -86 9 -88.5 L10 -85 Q2 -82 -6.5 -85.5 Z", fill: stole},
      {path: "M5.5 -87 Q11.5 -84 11 -76 L9.6 -55 L4.6 -55 L5.4 -78 Z", fill: stole},
      {line: "M5.6 -76 L5 -56", color: shade(stole), width: 0.8},
    ],
    arms: [{sleeve: shade(kurta), cuff: shade(kurta, 0.9)}, {sleeve: kurta, cuff: shade(kurta, 1.1)}],
  }),
  // A kurta to the knee over pyjamas, with a sleeveless jacket over it or not
  kurtaPyjama: (kurta: number, trim: number, pyjama: number, jacket?: number): Outfit => ({
    legs: [
      {cloth: shade(pyjama, 0.9), hem: shade(pyjama, 0.9), sandal: 0x3b2a20, width: 5.5, hemHeight: 0.1},
      {cloth: pyjama, hem: pyjama, sandal: 0x4a3426, width: 5.5, hemHeight: 0.1},
    ],
    lower: [],
    body: [
      {path: "M-9 -87 Q2 -90 9.5 -86 L12.5 -30 L-11.5 -30 Q-12 -60 -9 -87 Z", fill: kurta},
      {path: "M-9 -87 Q-12 -60 -11.5 -30 L-6.5 -30 Q-8 -60 -5.5 -87.5 Z", fill: shade(kurta, 0.88)},
      {line: "M-12 -33 L12.6 -33", color: trim, width: 1},
      ...(jacket === undefined ? [{line: "M8.4 -86 L9.4 -66", color: trim, width: 1.2} as Shape] : [
        {path: "M-9.4 -86.5 Q-1 -89.5 7 -87.5 L9.6 -50 L-11.2 -50 Q-11.8 -67 -9.4 -86.5 Z", fill: jacket} as Shape,
        {line: "M7.2 -86 L9.4 -51", color: trim, width: 0.9} as Shape,
      ]),
    ],
    arms: [{sleeve: shade(kurta, 0.85), cuff: shade(kurta, 0.85)}, {sleeve: kurta, cuff: kurta}],
  }),
  // A sari with a border, its pallu over the shoulder, and a blouse
  sari: (sari: number, border: number, blouse: number): Outfit => ({
    feet: [0x6b3a1f, 0x8a4b2a],
    lower: [
      {path: "M-9 -60 L9.5 -60 L13 -2.5 L-12.5 -2.5 Z", fill: sari},
      {path: "M-12.4 -8 L12.7 -8 L13 -2.5 L-12.5 -2.5 Z", fill: border},
      {line: "M3 -58 L5 -3", color: shade(sari, 0.8), width: 0.8},
      {line: "M6 -58 L8.5 -3", color: shade(sari, 0.8), width: 0.8},
    ],
    body: [
      {path: "M-8.5 -87 Q2 -90 9 -86 L9.5 -59 L-9.5 -59 Q-10.5 -77 -8.5 -87 Z", fill: blouse},
      {path: "M5 -88 Q11 -80 2 -66 Q-6 -56 -10 -46 L-13 -24 L-8.5 -24 L-6 -44 Q0 -56 7 -64 Q14 -76 9 -88.5 Z", fill: shade(sari, 1.08)},
      {line: "M5 -88 Q11 -80 2 -66 Q-6 -56 -10 -46 L-13 -24", color: border, width: 1.6},
    ],
    arms: [
      {sleeve: blouse, cuff: border, sleeveEnd: -72, bangles: 0xf2c14e},
      {sleeve: blouse, cuff: border, sleeveEnd: -72, bangles: 0xf2c14e},
    ],
  }),
  // A long flared skirt with a border, a short blouse, and a dupatta flowing behind
  lehenga: (skirt: number, border: number, choli: number, dupatta: number): Outfit => ({
    feet: [0xa61e4d, 0xc2255c],
    lower: [
      {path: "M-8.5 -62 L9 -62 Q15 -30 17 -3 L-16 -3 Q-14 -30 -8.5 -62 Z", fill: skirt},
      {path: "M-15.6 -9 L16.6 -9 L17 -3 L-16 -3 Z", fill: border},
      {line: "M-12.6 -36 Q0 -33 13.6 -36", color: border, width: 1},
    ],
    body: [
      {path: "M-8.5 -87 Q2 -90 9 -86 L9.5 -62 L-9 -62 Q-10.5 -77 -8.5 -87 Z", fill: choli},
      {path: "M6 -88 Q-4 -74 -11 -62 Q-16 -50 -19 -40 L-15 -40 Q-12 -52 -7 -62 Q0 -74 9 -86 Z", fill: dupatta},
    ],
    arms: [
      {sleeve: choli, cuff: border, sleeveEnd: -74, bangles: 0xe03131},
      {sleeve: choli, cuff: border, sleeveEnd: -74, bangles: 0xe03131},
    ],
  }),
  // A long kameez over loose salwar, with a dupatta round the neck falling behind
  salwarKameez: (kameez: number, salwar: number, dupatta: number): Outfit => ({
    legs: [
      {cloth: shade(salwar, 0.9), hem: shade(salwar, 0.75), sandal: 0x6b3a1f, width: 7.5, hemHeight: 2},
      {cloth: salwar, hem: shade(salwar, 0.85), sandal: 0x8a4b2a, width: 7.5, hemHeight: 2},
    ],
    lower: [],
    body: [
      {path: "M-8.5 -87 Q2 -90 9 -86 L13 -27 L-12 -27 Q-12 -60 -8.5 -87 Z", fill: kameez},
      {line: "M-11.8 -30 L12.8 -30", color: shade(kameez, 0.7), width: 1.2},
      {path: "M-8 -87.5 Q-14 -70 -14.5 -46 L-10.5 -46 Q-10 -68 -4.5 -85 Z", fill: shade(dupatta, 0.88)},
      {path: "M-7 -89 Q2 -85 9 -88.5 L10.2 -84 Q2 -80 -7.5 -84.5 Z", fill: dupatta},
    ],
    arms: [
      {sleeve: shade(kameez, 0.85), cuff: shade(kameez, 0.7), sleeveEnd: -60, bangles: 0xf2c14e},
      {sleeve: kameez, cuff: shade(kameez, 0.7), sleeveEnd: -60, bangles: 0xf2c14e},
    ],
  }),
  // A shirt tucked into trousers, and shoes
  shirtTrousers: (shirt: number, trousers: number): Outfit => ({
    legs: [
      {cloth: shade(trousers, 0.88), hem: shade(trousers, 0.88), sandal: 0x241a14, width: 5.6, hemHeight: 0.1},
      {cloth: trousers, hem: trousers, sandal: 0x2e221a, width: 5.6, hemHeight: 0.1},
    ],
    lower: [],
    body: [
      {path: "M-9 -87 Q2 -90 9.5 -86 L10.5 -48 L-10 -48 Q-11 -66 -9 -87 Z", fill: shirt},
      {path: "M2.5 -89 L9.4 -88.5 L7.5 -84.5 Z", fill: shade(shirt, 1.12)},
      {line: "M8.6 -84 L9.8 -50", color: shade(shirt, 0.8), width: 0.7},
      {rect: [-10.2, -50, 21, 3], fill: 0x3a2a20},
    ],
    arms: [{sleeve: shade(shirt, 0.85), cuff: shade(shirt, 0.85), sleeveEnd: -58}, {sleeve: shirt, cuff: shirt, sleeveEnd: -58}],
  }),
}

// The first house's family, each drawn to suit them
const looks = {
  grandfather: look(2, "bald", grey, outfits.dhotiKurta(0xd9541e, 0xf29a1f, 0xf0dca8, 0xe8890c), 1, [moustache(white)]),
  grandson: look(2, "boy", black, outfits.dhotiKurta(0xd9541e, 0xf29a1f, 0xf0dca8, 0xe8890c), 0.66),
  sari: look(2, "bun", black, outfits.sari(0xc2255c, 0xf2c14e, 0x7b1640), 0.97, [...gajra, bindi]),
  youngMan: look(2, "short", 0x1b1411, outfits.kurtaPyjama(0x2f6db5, 0xf2c14e, 0xf3efe6), 1.03),
  girl: look(2, "plait", black, outfits.lehenga(0x2b8a3e, 0xf2c14e, 0xf08c00, 0xffd43b), 0.8),
}

type Who = keyof typeof looks

// Colours clothes come in: festive brights, and the creams and whites worn with them
const brights = [
  0xd9541e, 0xc2255c, 0x2f6db5, 0x2b8a3e, 0x7b2cbf, 0xe8890c, 0x0c8599, 0xa61e4d, 0xf08c00, 0x5c940d,
  0x1864ab, 0xd6336c, 0x862e9c, 0xf59f00, 0x2f9e44, 0xc92a2a,
]
const golds = [0xf2c14e, 0xffd43b, 0xe8890c, 0xfab005]
const creams = [0xf3efe6, 0xf0dca8, 0xe9e2d0, 0xffffff]
const darks = [0x343a40, 0x1c3d5a, 0x4a3426, 0x2b2b2b, 0x3d4f6a]
const hairColours = [black, 0x2b1d14, 0x3b2418]

// Someone made up for a role, picking from what suits it with a source of randomness
const makeLook = (role: Role, random: () => number): Look => {
  const pick = <T>(items: T[]) => items[Math.floor(random() * items.length)]
  const tone = Math.floor(random() * tones.length)
  const bright = () => pick(brights)
  const hair = pick(hairColours)
  switch (role) {
  case "grandfather":
    return random() < 0.4
      ? look(tone, "turban", pick([0xf08c00, 0xc92a2a, 0xfab005, 0xffffff, 0x1864ab]), outfits.kurtaPyjama(pick(creams), pick(golds), pick(creams), random() < 0.6 ? pick(darks) : undefined), 1, beard(white))
      : look(tone, "bald", grey, outfits.dhotiKurta(pick([bright(), pick(creams)]), pick(golds), pick(creams), bright()), 1, random() < 0.5 ? [moustache(white), ...glasses] : [moustache(white)])
  case "grandmother":
    return look(tone, "bun", grey, outfits.sari(pick([pick(creams), bright()]), bright(), bright()), 0.94, random() < 0.6 ? [...gajra, ...glasses, bindi] : [...gajra, bindi])
  case "man": {
    const kind = random()
    return kind < 0.4
      ? look(tone, random() < 0.2 ? "turban" : "short", random() < 0.2 ? bright() : hair, outfits.kurtaPyjama(bright(), pick(golds), pick(creams), random() < 0.4 ? pick(darks) : undefined), 1.02, random() < 0.4 ? [moustache(hair)] : random() < 0.3 ? beard(hair) : [])
      : kind < 0.7
        ? look(tone, "short", hair, outfits.shirtTrousers(pick([bright(), pick(creams)]), pick(darks)), 1.02, random() < 0.4 ? [moustache(hair)] : [])
        : look(tone, "short", hair, outfits.dhotiKurta(bright(), pick(golds), pick(creams), pick(golds)), 1, random() < 0.5 ? [moustache(hair)] : [])
  }
  case "woman":
    return random() < 0.55
      ? lookWithGajra(tone, pick<HairStyle>(["bun", "plait", "open"]), hair, outfits.sari(bright(), pick(golds), bright()), 0.97, [bindi])
      : lookWithGajra(tone, pick<HairStyle>(["plait", "open", "bun"]), hair, outfits.salwarKameez(bright(), pick([pick(creams), bright()]), bright()), 0.97, random() < 0.6 ? [bindi] : [])
  case "teen":
    return random() < 0.5
      ? look(tone, "spiky", hair, outfits.shirtTrousers(bright(), pick(darks)), 0.9)
      : look(tone, pick<HairStyle>(["plait", "open"]), hair, outfits.lehenga(bright(), pick(golds), bright(), pick(golds)), 0.88)
  case "boy":
    return random() < 0.5
      ? look(tone, "boy", hair, outfits.kurtaPyjama(bright(), pick(golds), pick(creams)), 0.66)
      : look(tone, "boy", hair, outfits.dhotiKurta(bright(), pick(golds), pick(creams), bright()), 0.66)
  case "girl":
    return look(tone, "plait", hair, outfits.lehenga(bright(), pick(golds), bright(), pick(golds)), 0.68)
  }
}


// What a guest can have in their hand: a lit diya, a firework they've brought, a
// match to light it with, or what's left of a burnt-out one, to take away
type Held = "diya" | "firework" | "match" | "spent"

const diwaliHeld = (): Holdable => {
  const flamePath = "M0 -2 Q-2.6 -6 0 -10.5 Q2.6 -6 0 -2 Z"
  const diya = new Container()
  const diyaFlame = new Graphics().path(new GraphicsPath(flamePath)).fill(0xffc04a)
  diya.addChild(new Graphics()
    .path(new GraphicsPath("M-6 -1 Q0 6 6 -1 Z")).fill(0xb5532a)
    .path(new GraphicsPath("M-6 -1 L6 -1 L5 -2.2 L-5 -2.2 Z")).fill(0x8a3d1f), diyaFlame)
  // A little anar, as a firework in hand looks much like any other
  const firework = new Graphics()
    .path(new GraphicsPath("M-5 3 L5 3 L1.6 -8 L-1.6 -8 Z")).fill(0x9a5a32)
    .rect(-3.6, -2.5, 7.2, 2).fill(0xc92a2a)
    .path(new GraphicsPath("M0 -8 Q1.5 -10 0.5 -12")).stroke({color: 0xd8c8a0, width: 0.8})
  const spent = new Graphics()
    .path(new GraphicsPath("M-5 3 L5 3 L1.6 -6 Q0 -9 -1.6 -6 Z")).fill(0x3a3034)
    .path(new GraphicsPath("M-2 -4 Q0 -7 2 -4 Z")).fill(0x1d181a)
  const match = new Container()
  const matchFlame = new Graphics().path(new GraphicsPath(flamePath)).fill(0xffb23a)
  matchFlame.position.set(0, -8)
  matchFlame.scale.set(0.6)
  match.addChild(new Graphics().rect(-0.6, -9, 1.2, 10).fill(0xd9b26a).circle(0, -9, 1).fill(0x8a2a1a), matchFlame)
  const things: Record<Held, Container> = {diya, firework, match, spent}
  return {things, flames: {diya: diyaFlame, match: matchFlame}}
}

// The first house's family. The grandson follows his grandfather in and out, and stays
// near him
const firstFamily: Member[] = [
  {look: looks.grandfather, speed: 22, firstOut: 2},
  {look: looks.grandson, speed: 34, firstOut: 2.8, child: true, follows: 0},
  {look: looks.sari, speed: 28, firstOut: 7},
  {look: looks.youngMan, speed: 32, firstOut: 12},
  {look: looks.girl, speed: 36, firstOut: 17, child: true},
]

// The fireworks the neighbours bring out to set off, the commoner ones more often
const guestFireworks: FireworkKind[] = ["anar", "anar", "anar", "chakri", "chakri", "chakri", "rocket", "rocket", "skyshot", "laddi", "sutli"]

export {diwaliHeld, firstFamily, guestFireworks, looks, makeLook}
export type {Held, Who}
