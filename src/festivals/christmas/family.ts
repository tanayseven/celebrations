import {beard, glasses, grey, look, moustache, shade, tones, white} from "../../core/figure"
import type {Look, Outfit, Role, Shape, Tone} from "../../core/figure"

// What the families on the snowy street wear for Christmas: winter coats with scarves
// and bobble hats, Christmas jumpers, velvet party dresses, a Santa suit now and then on
// a grandad or a dad, and elf outfits and reindeer antlers on the children, with boots
// and mittens against the cold. In the figures' own units, facing right (core/figure.ts)

// Skin tones, as at Diwali, and fairer ones too
const fair: Tone[] = [
  {skin: 0xf3d2bb, dark: 0xd9b096},
  {skin: 0xeec3a2, dark: 0xd2a483},
]
const skins = [...fair, ...fair, ...tones]

const reds = [0xc92a2a, 0xb02525, 0xa61e4d, 0x9c1f2e]
const greens = [0x2b8a3e, 0x1f6b3a, 0x0b7a55, 0x2f6b4f]
const coats = [0x1c3d5a, 0x5c5f66, 0xb08050, 0x7b1d2a, 0x2b2b2b, 0x3d4f6a, 0x6b4a32, 0x1f6b3a]
const knits = [...reds, ...greens, 0x1c3d5a, 0xf3efe6, 0x7b1d2a]
const woolly = [0xf3efe6, 0xffffff, 0xf2c14e, ...reds, ...greens, 0x74c0fc]
const jeans = [0x3b5b8c, 0x2c4770, 0x343a40, 0x4a3426]
const boots = [0x3a2418, 0x241a14, 0x5a3a24, 0x1d1411]
const hairColours = [0x1d1411, 0x2b1d14, 0x5a3a24, 0x8a5a2b, 0xd9b26a, 0xe8c98a, 0x8a3b1f]
const fur = 0xf8f6f0
const gold = 0xf2c14e

// What's on the head, over the hair
const hats = {
  // Red, flopping back to a white bobble, with a white furry brim
  santa: (colour = 0xc92a2a): Shape[] => [
    {path: "M-7.5 -101 Q-5 -112.5 3.5 -112.5 Q9.5 -110.5 10.8 -102.5 Z", fill: colour},
    {path: "M-4 -110 Q-11.5 -112 -14.5 -102.5 L-11.2 -102 Q-9.5 -107.5 -1 -107.5 Z", fill: colour},
    {path: "M-8.4 -99.4 Q1 -105.4 11.4 -101.6 L11.4 -98 Q1 -101.8 -8.4 -96 Z", fill: fur},
    {ellipse: [-13.2, -101.2, 2.8, 2.8], fill: fur},
  ],
  // A knitted hat with a turned-up rib and a bobble
  bobble: (colour: number, bobble: number): Shape[] => [
    {path: "M-7.8 -100 Q-6.5 -112 3 -112.4 Q11 -111.5 11.2 -101 Z", fill: colour},
    {path: "M-8.2 -101.8 Q1.5 -104.5 11.4 -102.2 L11.4 -98.6 Q1.5 -101 -8.2 -97.8 Z", fill: shade(colour, 0.8)},
    {line: "M-2 -110.6 L-1.2 -103.4 M3 -111.6 L3.2 -103.8 M7.4 -110 L7.6 -103.4", color: shade(colour, 0.85), width: 0.7},
    {ellipse: [2.5, -113.6, 3.4, 3.4], fill: bobble},
  ],
  // An elf's pointed hat, with a bell on its tip
  elf: (colour: number, band: number): Shape[] => [
    {path: "M-7.6 -100.5 Q2 -105 10.8 -101.5 Q4 -112 -11 -125 Q-6 -111 -7.6 -100.5 Z", fill: colour},
    {path: "M-8.2 -99.6 Q1.5 -104.6 11.2 -101.4 L11.2 -98.4 Q1.5 -101.6 -8.2 -96.8 Z", fill: band},
    {ellipse: [-11, -125, 1.8, 1.8], fill: gold},
  ],
  // A headband with a reindeer's antlers, and a red nose to go with it
  antlers: (): Shape[] => [
    {line: "M-5 -103 Q1 -109 9.4 -105", color: 0x6b4a32, width: 1.6},
    {line: "M-2 -107 L-5 -118 M-4 -113.5 L-8.5 -116 M-4.6 -115.6 L-2.2 -120", color: 0x8a5a2b, width: 1.5},
    {line: "M4.5 -108.2 L5.5 -119 M5.2 -114.5 L1.6 -117.6 M5.4 -116.4 L8.8 -120", color: 0x8a5a2b, width: 1.5},
    {ellipse: [12, -94.8, 1.7, 1.7], fill: 0xe03131},
  ],
  // Fluffy earmuffs on a band
  earmuffs: (colour: number): Shape[] => [
    {line: "M-1 -100 Q1 -110 4 -107", color: shade(colour, 0.7), width: 1.4},
    {ellipse: [-1, -97, 3.6, 4.2], fill: colour},
  ],
}

// A scarf round the neck, its end hanging down the front, with stripes across it
const scarf = (colour: number, stripe: number): Shape[] => [
  {path: "M-7.5 -89.5 Q2 -85 10 -88.8 L10.6 -83.6 Q2 -80 -8 -84.5 Z", fill: colour},
  {path: "M5.6 -85 L10.4 -85.4 L10.6 -66 L6.2 -66 Z", fill: colour},
  {line: "M5.9 -72 L10.5 -72 M6 -69 L10.6 -69", color: stripe, width: 1},
  {line: "M6.4 -65.8 L6.4 -63.6 M8.2 -65.8 L8.4 -63.6 M10.2 -65.8 L10.4 -63.6", color: colour, width: 0.8},
]

const outfits = {
  // A coat to the knee, buttoned up, over trousers tucked into boots, with mittens
  coat: (coat: number, trousers: number, boot: number, mittens: number, extras: Shape[] = []): Outfit => ({
    legs: [
      {cloth: shade(trousers, 0.88), hem: shade(boot, 0.8), sandal: shade(boot, 0.9), width: 5.6, hemHeight: 0.1, boot: 15},
      {cloth: trousers, hem: shade(boot, 0.8), sandal: boot, width: 5.6, hemHeight: 0.1, boot: 15},
    ],
    lower: [],
    body: [
      {path: "M-9.5 -87 Q2 -90 10 -86 L13 -32 L-12.5 -32 Q-12.8 -60 -9.5 -87 Z", fill: coat},
      {path: "M-9.5 -87 Q-12.8 -60 -12.5 -32 L-7 -32 Q-8.5 -60 -6 -87.5 Z", fill: shade(coat, 0.86)},
      {line: "M9.2 -84 L12 -33", color: shade(coat, 0.7), width: 0.8},
      ...[-79, -70, -61, -52, -43].map((y): Shape => ({ellipse: [8.4 + (y + 84) * 0.055, y, 1, 1], fill: shade(coat, 0.55)})),
      {path: "M-10.6 -58 L10.9 -58 L11 -55 L-10.8 -55 Z", fill: shade(coat, 0.8)},
      ...extras,
    ],
    arms: [
      {sleeve: shade(coat, 0.84), cuff: shade(coat, 0.7), mittens: shade(mittens, 0.85)},
      {sleeve: coat, cuff: shade(coat, 0.8), mittens},
    ],
  }),
  // A knitted Christmas jumper, a band of snowflakes and zigzags across the chest, over
  // jeans or trousers and boots or shoes
  jumper: (jumper: number, pattern: number, trousers: number, shoe: number, boot?: number): Outfit => ({
    legs: [
      {cloth: shade(trousers, 0.88), hem: shade(trousers, 0.88), sandal: shade(shoe, 0.9), width: 5.6, hemHeight: 0.1, boot},
      {cloth: trousers, hem: trousers, sandal: shoe, width: 5.6, hemHeight: 0.1, boot},
    ],
    lower: [],
    body: [
      {path: "M-9 -87 Q2 -90 9.8 -86 L11 -46 L-10.6 -46 Q-11.2 -66 -9 -87 Z", fill: jumper},
      {path: "M-9 -87 Q-11.2 -66 -10.6 -46 L-6 -46 Q-7.6 -66 -5.6 -87.5 Z", fill: shade(jumper, 0.86)},
      {path: "M-10.3 -74 L10.1 -74.4 L10.4 -66 L-10.6 -65.6 Z", fill: pattern},
      {line: "M-10 -70 L-7 -72.5 L-4 -70 L-1 -72.5 L2 -70 L5 -72.5 L8 -70", color: jumper, width: 0.9},
      {line: "M-8.5 -68 L-6.5 -68 M-1.5 -68 L0.5 -68 M5 -68 L7 -68", color: jumper, width: 0.9},
      {ellipse: [3, -80, 1.3, 1.3], fill: pattern},
      {ellipse: [-4, -58, 1.3, 1.3], fill: pattern},
      {ellipse: [6, -55, 1.1, 1.1], fill: pattern},
      {path: "M-10.6 -49.6 L11 -49.6 L11 -46 L-10.6 -46 Z", fill: shade(jumper, 0.82)},
      {path: "M-6 -89.6 Q2 -86 9.4 -88.6 L9.8 -86 Q2 -83.4 -6.4 -87 Z", fill: shade(jumper, 0.82)},
    ],
    arms: [
      {sleeve: shade(jumper, 0.84), cuff: shade(jumper, 0.7)},
      {sleeve: jumper, cuff: shade(jumper, 0.82)},
    ],
  }),
  // A velvet party dress to the knee with a white furry hem and a sash, over tights
  dress: (dress: number, sash: number, tights: number, shoe: number): Outfit => ({
    legs: [
      {cloth: shade(tights, 0.88), hem: shade(tights, 0.88), sandal: shade(shoe, 0.9), width: 3.8, hemHeight: 0.1},
      {cloth: tights, hem: tights, sandal: shoe, width: 3.8, hemHeight: 0.1},
    ],
    lower: [
      {path: "M-9 -58 L9.5 -58 Q13 -44 15 -30 L-14.5 -30 Q-12.5 -44 -9 -58 Z", fill: dress},
      {line: "M2 -56 Q4 -44 5 -32 M-3 -56 Q-5 -44 -6 -32", color: shade(dress, 0.8), width: 0.8},
      {path: "M-14.8 -33.6 L15.2 -33.6 L15.4 -29 L-15 -29 Z", fill: fur},
    ],
    body: [
      {path: "M-8.5 -87 Q2 -90 9 -86 L9.6 -57 L-9.6 -57 Q-10.5 -77 -8.5 -87 Z", fill: dress},
      {path: "M-7 -89 Q2 -86 9 -88.5 L9.4 -85.6 Q2 -83 -7.4 -86.2 Z", fill: fur},
      {path: "M-9.8 -61 L9.8 -61 L9.8 -56.6 L-9.8 -56.6 Z", fill: sash},
      {ellipse: [-9, -58.8, 2.4, 2], fill: sash},
    ],
    arms: [
      {sleeve: shade(dress, 0.84), cuff: fur},
      {sleeve: dress, cuff: fur},
    ],
  }),
  // A long skirt under a cardigan, boots peeping out from under its hem
  skirt: (skirt: number, cardigan: number, blouse: number, boot: number): Outfit => ({
    feet: [shade(boot, 0.9), boot],
    lower: [
      {path: "M-9 -56 L9.5 -56 L12.5 -3 L-12 -3 Z", fill: skirt},
      {line: "M2 -54 L3.6 -4 M6 -54 L8.4 -4", color: shade(skirt, 0.82), width: 0.8},
    ],
    body: [
      {path: "M-8.5 -87 Q2 -90 9 -86 L9.8 -55 L-9.8 -55 Q-10.5 -77 -8.5 -87 Z", fill: blouse},
      {path: "M-9 -87.4 Q0 -90 5.5 -88.6 L7.6 -44 L-11.4 -44 Q-11.8 -66 -9 -87.4 Z", fill: cardigan},
      {line: "M5.6 -88 L7.6 -44.4", color: shade(cardigan, 0.7), width: 1.2},
      ...[-80, -71, -62, -53].map((y): Shape => ({ellipse: [6.2 + (y + 88) * 0.03, y, 0.9, 0.9], fill: shade(cardigan, 0.55)})),
    ],
    arms: [
      {sleeve: shade(cardigan, 0.84), cuff: shade(cardigan, 0.7)},
      {sleeve: cardigan, cuff: shade(cardigan, 0.8)},
    ],
  }),
  // Father Christmas's red suit, trimmed with white fur, a black belt with a gold buckle,
  // black boots and white gloves
  santa: (): Outfit => ({
    legs: [
      {cloth: 0xa82222, hem: 0x141010, sandal: 0x141010, width: 7, hemHeight: 0.1, boot: 17},
      {cloth: 0xc92a2a, hem: 0x1d1411, sandal: 0x1d1411, width: 7, hemHeight: 0.1, boot: 17},
    ],
    lower: [],
    body: [
      {path: "M-10 -87 Q2 -90.5 10.5 -86 Q15 -64 14 -36 L-13 -36 Q-13.5 -62 -10 -87 Z", fill: 0xc92a2a},
      {path: "M-10 -87 Q-13.5 -62 -13 -36 L-7.6 -36 Q-9 -62 -6.4 -87.6 Z", fill: 0xa82222},
      {path: "M-13.4 -40 L14.2 -40 L14 -35 L-13.2 -35 Z", fill: fur},
      {path: "M8.4 -86 L11.4 -86.4 Q15.2 -64 14.2 -40 L10.6 -40 Q11.6 -64 8.4 -86 Z", fill: fur},
      {path: "M-13.4 -57 L14.2 -57 L14.4 -51.5 L-13.4 -51.5 Z", fill: 0x1d1411},
      {rect: [8.6, -58, 5.4, 7.6], fill: gold},
      {rect: [9.8, -56.6, 3, 4.8], fill: 0x1d1411},
    ],
    arms: [
      {sleeve: 0xa82222, cuff: fur, mittens: 0xe8e8e8},
      {sleeve: 0xc92a2a, cuff: fur, mittens: 0xf8f8f8},
    ],
  }),
  // An elf's green tunic with a jagged hem and a belt, over stripy red tights and
  // pointed shoes
  elf: (tunic: number, tights: number): Outfit => ({
    legs: [
      {cloth: shade(tights, 0.88), hem: fur, sandal: shade(tunic, 0.7), width: 4.2, hemHeight: 2},
      {cloth: tights, hem: fur, sandal: shade(tunic, 0.8), width: 4.2, hemHeight: 2},
    ],
    lower: [],
    body: [
      {path: "M-8.6 -87 Q2 -90 9.2 -86 L12.6 -38 L9 -42 L5 -37.6 L1 -42 L-3 -37.6 L-7 -42 L-11.6 -38 Q-11.6 -64 -8.6 -87 Z", fill: tunic},
      {path: "M-8.6 -87 Q-11.6 -64 -11.6 -38 L-7 -42 Q-7.6 -64 -5.2 -87.6 Z", fill: shade(tunic, 0.85)},
      {path: "M-6.6 -89.4 L-1 -84 L3 -89.6 L6.8 -84 L9.6 -88.6 L9.6 -86.2 L6.8 -81.6 L3 -87 L-1 -81.6 L-6.8 -87 Z", fill: 0xc92a2a},
      {path: "M-10.8 -56 L11.4 -56 L11.6 -51.6 L-10.9 -51.6 Z", fill: 0x1d1411},
      {rect: [6.4, -56.8, 4.6, 6], fill: gold},
    ],
    arms: [
      {sleeve: shade(tunic, 0.84), cuff: 0xc92a2a},
      {sleeve: tunic, cuff: 0xc92a2a},
    ],
  }),
}

// Someone made up for a role, picking from what suits it with a source of randomness
const makeChristmasLook = (role: Role, random: () => number): Look => {
  const pick = <T>(items: T[]) => items[Math.floor(random() * items.length)]
  const skin = pick(skins)
  const hair = pick(hairColours)
  const wrapped = () => scarf(pick(woolly), pick(woolly))
  const hat = (): Shape[] => {
    const kind = random()
    return kind < 0.55 ? hats.bobble(pick(knits), pick(woolly)) : kind < 0.75 ? hats.earmuffs(pick(woolly)) : []
  }
  const coat = (size: number, style: "short" | "boy" | "bun" | "open" | "bald" | "spiky", colour: number, face: Shape[] = []) =>
    look(skin, style, colour, outfits.coat(pick(coats), pick(jeans), pick(boots), pick(woolly), wrapped()), size, [...face, ...hat()])
  switch (role) {
  case "grandfather": {
    const kind = random()
    return kind < 0.3
      ? look(skin, "bald", white, outfits.santa(), 1.02, [...beard(white), ...hats.santa()])
      : kind < 0.65
        ? look(skin, "bald", grey, outfits.jumper(pick(knits), pick(woolly), pick([0x5c5f66, 0x4a3426, 0x343a40]), pick(boots)), 1, random() < 0.5 ? [moustache(white), ...glasses] : [...glasses])
        : coat(1, "bald", grey, [moustache(white)])
  }
  case "grandmother":
    return random() < 0.6
      ? look(skin, "bun", pick([grey, white]), outfits.skirt(pick([...reds, ...greens, 0x1c3d5a]), pick(knits), pick([0xf3efe6, 0xffffff]), pick(boots)), 0.94, random() < 0.6 ? glasses : [])
      : look(skin, "bun", pick([grey, white]), outfits.coat(pick(coats), pick(jeans), pick(boots), pick(woolly), wrapped()), 0.94, [...(random() < 0.5 ? glasses : []), ...hat()])
  case "man": {
    const kind = random()
    const face = random() < 0.3 ? beard(hair) : random() < 0.3 ? [moustache(hair)] : []
    return kind < 0.12
      ? look(skin, "short", hair, outfits.santa(), 1.03, [...beard(white), ...hats.santa()])
      : kind < 0.55
        ? look(skin, "short", hair, outfits.jumper(pick(knits), pick(woolly), pick(jeans), pick(boots), random() < 0.5 ? 12 : undefined), 1.02, [...face, ...(random() < 0.3 ? hats.santa() : [])])
        : coat(1.02, "short", hair, face)
  }
  case "woman": {
    const kind = random()
    const style = pick<"bun" | "open">(["bun", "open", "open"])
    return kind < 0.35
      ? look(skin, style, hair, outfits.dress(pick([...reds, ...greens]), pick([gold, fur]), pick([0x1d1411, 0x2b2b2b, 0x6b1a1a]), pick([0x1d1411, 0x7b1d2a])), 0.97, random() < 0.3 ? hats.santa() : [])
      : kind < 0.7
        ? look(skin, style, hair, outfits.jumper(pick(knits), pick(woolly), pick(jeans), pick(boots), 14), 0.97, random() < 0.4 ? hats.santa() : hat())
        : coat(0.97, style, hair)
  }
  case "teen":
    return random() < 0.5
      ? look(skin, "spiky", hair, outfits.jumper(pick(knits), pick(woolly), pick(jeans), pick([0xf8f8f8, 0x1d1411])), 0.9, random() < 0.4 ? hats.antlers() : hats.bobble(pick(knits), pick(woolly)))
      : look(skin, "open", hair, outfits.jumper(pick(knits), pick(woolly), pick(jeans), pick(boots), 14), 0.88, random() < 0.5 ? hats.antlers() : hats.santa())
  case "boy": {
    const kind = random()
    return kind < 0.4
      ? look(skin, "boy", hair, outfits.elf(pick(greens), pick(reds)), 0.66, hats.elf(pick(greens), pick(reds)))
      : kind < 0.7
        ? look(skin, "boy", hair, outfits.jumper(pick(knits), pick(woolly), pick(jeans), pick(boots), 11), 0.66, hats.antlers())
        : coat(0.66, "boy", hair)
  }
  case "girl": {
    const kind = random()
    return kind < 0.45
      ? look(skin, "plait", hair, outfits.dress(pick([...reds, ...greens]), pick([gold, fur]), pick([0xf8f8f8, 0x1d1411, 0xc92a2a]), pick([0x1d1411, 0xa61e4d])), 0.68, random() < 0.5 ? hats.antlers() : [])
      : kind < 0.75
        ? look(skin, "plait", hair, outfits.elf(pick(greens), pick(reds)), 0.68, hats.elf(pick(greens), pick(reds)))
        : look(skin, "plait", hair, outfits.coat(pick(coats), pick(jeans), pick(boots), pick(woolly), wrapped()), 0.68, hats.bobble(pick(knits), pick(woolly)))
  }
  }
}

export {makeChristmasLook}
