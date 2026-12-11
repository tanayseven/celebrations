import {Container, Graphics, GraphicsPath, PointData} from "pixi.js"

// The people on the porches, each drawn side-on facing right, in their own units with
// their feet at (0, 0) and standing about 105 tall. Each is put together from parts
// that turn about their joints: thighs at the hips, shins at the knees and feet at the
// ankles, upper arms at the shoulders and forearms at the elbows, the head at the neck,
// and the body leaning over at the hips, so they can walk with a real stride, and
// cheer, clap, wave, point, fold their hands and bend down to put something on the
// floor. What they wear, and what they carry, is each festival's own

type Shape =
  | {path: string, fill: number, alpha?: number}
  | {line: string, color: number, width: number}
  | {ellipse: [number, number, number, number], fill: number}
  | {rect: [number, number, number, number], fill: number, radius?: number}

const hip = {x: 0, y: -50}
const knee = {x: 0, y: -27}
const ankle = {x: 0, y: -4}
const shoulder = {x: 1, y: -82}
const elbow = {x: 1, y: -66}
const hand = {x: 1, y: -49}
const neck = {x: 1, y: -89}
// How long the thigh and the shin are, and how far the sole is below the ankle
const thighLength = Math.abs(knee.y - hip.y)
const shinLength = Math.abs(ankle.y - knee.y)
const soleBelow = -ankle.y

// Skin tones, each with a darker shade for the neck and ear
type Tone = {skin: number, dark: number}
const tones: Tone[] = [
  {skin: 0xe0b08a, dark: 0xc4916b},
  {skin: 0xd09a6c, dark: 0xb27c52},
  {skin: 0xc68a5c, dark: 0xa96f45},
  {skin: 0xa86f45, dark: 0x8a5634},
  {skin: 0x8a5a3a, dark: 0x6e4529},
  {skin: 0x6e4630, dark: 0x56361f},
]
const eye = 0x2b1d14
const black = 0x1d1411
const grey = 0xa3a3a3
const white = 0xe8e8e8

// The shapes drawn into a part that turns about a joint: the part sits at the joint,
// and its drawing is moved back by as much, so the drawing's own units still hold. A
// part inside another, like a forearm in an upper arm, sits at its joint as seen from
// the other's
const part = (shapes: Shape[], joint: PointData = {x: 0, y: 0}, within: PointData = {x: 0, y: 0}) => {
  const container = new Container()
  container.position.set(joint.x - within.x, joint.y - within.y)
  const graphics = new Graphics()
  shapes.forEach(shape => {
    if ("path" in shape) {
      graphics.path(new GraphicsPath(shape.path)).fill({color: shape.fill, alpha: shape.alpha ?? 1})
    } else if ("line" in shape) {
      graphics.path(new GraphicsPath(shape.line)).stroke({color: shape.color, width: shape.width, cap: "round"})
    } else if ("ellipse" in shape) {
      const [x, y, rx, ry] = shape.ellipse
      graphics.ellipse(x, y, rx, ry).fill(shape.fill)
    } else {
      const [x, y, width, height] = shape.rect
      ;(shape.radius ? graphics.roundRect(x, y, width, height, shape.radius) : graphics.rect(x, y, width, height))
        .fill(shape.fill)
    }
  })
  graphics.position.set(-joint.x, -joint.y)
  container.addChild(graphics)
  return container
}

// A leg's trousers or the like, with a hem at the ankle, and its shoe: a sandal, or a
// boot this tall, the trouser tucked into it
type Leg = {cloth: number, hem: number, sandal: number, width?: number, hemHeight?: number, boot?: number}
// An arm's sleeve, and its cuff, and bangles or mittens if they're worn
type Arm = {sleeve: number, cuff: number, sleeveEnd?: number, bangles?: number, mittens?: number}

const sandal = (colour: number): Shape => ({path: "M-4 -2 L11 -2 Q12 0 10 0 L-4.5 0 Z", fill: colour})
const bootSole = (colour: number): Shape => ({path: "M-4.6 -5 L8 -5 Q12.6 -3.6 12.2 0 L-4.6 0 Z", fill: colour})


// A stretch of a trouser leg, a dhoti or a sleeve, from one height to another, as wide
// as it is there: each widens a little towards its end
const cloth = (top: number, bottom: number, widthAt: (y: number) => number, x: number, fill: number): Shape => ({
  path: `M${x - widthAt(top)} ${top} L${x + widthAt(top)} ${top} L${x + widthAt(bottom)} ${bottom} L${x - widthAt(bottom)} ${bottom} Z`,
  fill,
})

// A leg in three parts: the thigh, the shin with the hem and ankle, and the foot. Each
// overlaps the next a little, with a round of cloth at the knee, so no gap shows as it
// bends
const legShapes = ({cloth: colour, hem, sandal: sandalColour, width = 7, hemHeight = 4, boot}: Leg, tone: Tone) => {
  const widthAt = (y: number) => width + (y - hip.y) / (ankle.y - 2 - hip.y)
  if (boot) {
    // The trouser goes into the boot, which comes up the shin
    return {
      thigh: [cloth(hip.y - 2, knee.y + 2, widthAt, 0, colour)],
      shin: [
        {ellipse: [0, knee.y, widthAt(knee.y) - 0.3, widthAt(knee.y) - 0.3], fill: colour} as Shape,
        cloth(knee.y, -boot + 1, widthAt, 0, colour),
        {rect: [-4.6, -boot, 9.2, boot - 2], fill: sandalColour, radius: 1.5} as Shape,
        {rect: [-5, -boot, 10, 1.6], fill: hem} as Shape,
      ],
      foot: [{ellipse: [0, ankle.y, 4.4, 3], fill: sandalColour} as Shape, bootSole(sandalColour)],
    }
  }
  return {
    thigh: [cloth(hip.y - 2, knee.y + 2, widthAt, 0, colour)],
    shin: [
      {ellipse: [0, knee.y, widthAt(knee.y) - 0.3, widthAt(knee.y) - 0.3], fill: colour} as Shape,
      cloth(knee.y, -6, widthAt, 0, colour),
      {rect: [-width - 1, -6 - hemHeight, 2 * width + 2, hemHeight], fill: hem} as Shape,
      {rect: [-2.5, -6, 5, 4], fill: tone.skin} as Shape,
    ],
    foot: [{ellipse: [0, ankle.y, 2.6, 2.6], fill: tone.skin} as Shape, sandal(sandalColour)],
  }
}

// An arm in two parts: the upper arm, and the forearm with the hand. The sleeve goes as
// far down as it does, across the elbow or not
const armShapes = ({sleeve, cuff, sleeveEnd = -53, bangles, mittens}: Arm, tone: Tone) => {
  const widthAt = (y: number) => 3.4 + (y - shoulder.y) / (hand.y - shoulder.y) * -0.6
  const long = sleeveEnd > elbow.y
  const upper: Shape[] = [
    {rect: [-2.1, shoulder.y, 6.2, elbow.y - shoulder.y + 3], fill: tone.skin, radius: 3},
    cloth(shoulder.y - 2, long ? elbow.y + 2 : sleeveEnd, widthAt, 1, sleeve),
  ]
  const lower: Shape[] = [
    {ellipse: [1, elbow.y, 3, 3], fill: long ? sleeve : tone.skin},
    {rect: [-1.8, elbow.y, 5.6, hand.y - elbow.y], fill: tone.skin, radius: 2.6},
  ]
  ;(long ? lower : upper).push(
    ...(long ? [cloth(elbow.y, sleeveEnd, widthAt, 1, sleeve)] : []),
    {rect: [-2.4, sleeveEnd - 2.5, 6.8, 2.5], fill: cuff},
  )
  if (bangles) {
    lower.push({rect: [-2.3, hand.y - 6, 6.6, 2.2], fill: bangles})
  }
  lower.push({ellipse: [hand.x, hand.y, mittens ? 3.9 : 3.4, mittens ? 3.9 : 3.4], fill: mittens ?? tone.skin})
  return {upper, lower}
}

const headShapes = (tone: Tone, hair: Shape[]): Shape[] => [
  {rect: [-2, -92, 6, 7], fill: tone.dark},
  {ellipse: [2, -98, 8.2, 9], fill: tone.skin},
  {path: "M9.5 -98 L12.2 -94.4 L9.6 -93.6 Z", fill: tone.skin},
  {ellipse: [7, -99, 0.95, 0.95], fill: eye},
  ...hair,
  {ellipse: [-1, -97, 1.7, 2.5], fill: tone.dark},
]

// Hair, and what's worn on the head or face, each in a colour
const hairStyles = {
  bald: (colour: number): Shape[] => [
    {path: "M-6.2 -102 Q-9.3 -96 -6 -90 L-3.6 -90.5 Q-6 -95.5 -3.6 -101.5 Z", fill: colour},
    {path: "M0.6 -101.8 Q-0.6 -99 0.4 -96.4 L-1.6 -96 Q-2.4 -99.5 -1 -102.3 Z", fill: colour},
    {line: "M5 -101.6 L9 -101.2", color: colour, width: 0.9},
  ],
  short: (colour: number): Shape[] => [{
    path: "M-6.8 -99 Q-4 -109 6 -106.5 Q10.6 -104.5 10.2 -100.5 Q5 -103 1.5 -102 Q-0.6 -98 -1.5 -95 L-6 -92.5 Q-8.6 -95 -6.8 -99 Z",
    fill: colour,
  }],
  boy: (colour: number): Shape[] => [
    {path: "M-6.8 -99 Q-4 -109.5 6 -107 Q10.8 -105 10.4 -100.5 Q5.5 -104 2 -102 Q-0.6 -98.5 -1.5 -95 L-6 -92 Q-8.8 -95 -6.8 -99 Z", fill: colour},
    {line: "M3 -106.5 Q7 -103 9.5 -103.5", color: colour, width: 1.6},
  ],
  spiky: (colour: number): Shape[] => [{
    path: "M-7 -98 L-6.5 -104 L-3.5 -103.5 L-2 -108.5 L1.5 -105.5 L4.5 -109.5 L6.5 -105.5 L10.5 -103.5 Q10.4 -101 9.5 -100.6 Q5 -103.5 1.5 -102 Q-0.6 -98 -1.5 -95 L-6 -92.5 Q-8.6 -95 -7 -98 Z",
    fill: colour,
  }],
  bun: (colour: number): Shape[] => [
    longHair(colour),
    {ellipse: [-8.6, -96, 4.2, 4.2], fill: colour},
  ],
  plait: (colour: number): Shape[] => [
    longHair(colour),
    {line: "M-6.5 -94 Q-11 -82 -9.5 -70", color: colour, width: 3.4},
    {ellipse: [-9.5, -68.5, 1.6, 1.6], fill: 0xe03131},
  ],
  open: (colour: number): Shape[] => [
    longHair(colour),
    {path: "M-6.5 -98 Q-11 -88 -9.5 -78 L-3.5 -79 Q-4.5 -88 -2 -93 Z", fill: colour},
  ],
  turban: (colour: number): Shape[] => [
    {path: "M-8.5 -99 Q-9 -110 2 -112 Q11.5 -111 11 -101 L9.5 -100.5 Q4 -103.5 -2 -101.5 Q-5 -98 -6 -94 Z", fill: colour},
    {line: "M-7.5 -104 Q2 -107 10.6 -103.5", color: 0x000000, width: 0.6},
    {line: "M-6 -108 Q2 -110.5 9 -108.5", color: 0x000000, width: 0.6},
  ],
}
type HairStyle = keyof typeof hairStyles

const longHair = (colour: number): Shape => ({
  path: "M-6.5 -100 Q-2 -109 7 -105.5 Q10.3 -103.5 10 -101 Q4 -103.5 1 -101 Q-1 -97 -2 -92 L-6.5 -91 Q-9 -95 -6.5 -100 Z",
  fill: colour,
})
const moustache = (colour: number): Shape => ({path: "M6.6 -93.4 Q10 -95 12 -92.6 Q9.4 -91.7 6.6 -92.4 Z", fill: colour})
const beard = (colour: number): Shape[] => [
  {path: "M-1 -95 Q-1 -88 5 -86.5 Q10.5 -86.5 11.8 -91.5 L9.5 -92 Q6 -91 3.5 -94.5 Z", fill: colour},
  moustache(colour),
]
const glasses: Shape[] = [
  {line: "M4.6 -98.4 Q7 -96.4 9.6 -98.4 Q9.6 -101.2 7 -101.2 Q4.6 -101.2 4.6 -98.4 Z", color: 0x3a2a20, width: 0.7},
  {line: "M4.6 -99.6 L-0.6 -98.6", color: 0x3a2a20, width: 0.7},
]

// What each person wears: their legs, or feet under a long skirt, what's below the
// waist that stays put as they lean, their body and arms
type Outfit = {
  legs?: [Leg, Leg]
  feet?: [number, number]
  lower: Shape[]
  body: Shape[]
  arms: [Arm, Arm]
}

// A darker shade of a colour, for what's on the far side, or a lighter one, up to white
const shade = (colour: number, by = 0.82) =>
  [16, 8, 0].reduce((sum, shift) => sum + (Math.min(255, Math.round(((colour >> shift) & 0xff) * by)) << shift), 0)

// How someone looks: their skin, hair and what's on their head or face, what they
// wear, and how big they are next to a grown-up
type Look = {tone: Tone, hair: Shape[], outfit: Outfit, size: number}

const look = (
  tone: number | Tone, style: HairStyle, hairColour: number, outfit: Outfit, size: number,
  extras: Shape[] = [],
): Look => ({tone: typeof tone === "number" ? tones[tone] : tone, hair: [...hairStyles[style](hairColour), ...extras], outfit, size})

// The kinds of people in a family made up for a house
type Role = "grandfather" | "grandmother" | "man" | "woman" | "teen" | "boy" | "girl"

// What a person's doing with their arms and body, besides walking
type Action =
  | "idle" | "cheer" | "clap" | "startle" | "namaste" | "bend" | "carry" | "talk" | "wave"
  | {point: PointData}
  // Head tipped back to look up at something high, like a rocket climbing or bursting,
  // cheering or clapping as they do, or with their arms down
  | {lookUp: PointData, with?: "cheer" | "clap"}

const easeRate = 9

// What a person can have in their hand, each kept upright however the arm's turned, by
// its name, and the flames of those that are lit, which flicker. Only one of them shows
// at a time
type Holdable = {things: Record<string, Container>, flames: Record<string, Container>}

const putInHand = ({things, flames}: Holdable) => {
  const holder = new Container()
  Object.values(things).forEach(thing => {
    thing.visible = false
    holder.addChild(thing)
  })
  holder.position.set(hand.x - elbow.x + 2, hand.y - elbow.y - 2)
  // How big each flame's drawn, to flicker about
  const flameSizes = new Map(Object.values(flames).map(flame => [flame, flame.scale.x]))
  return {holder, things, flames, flameSizes}
}

// How far a leg reaches down from the hip, with its thigh and its shin at these angles
// from hanging straight down
const legReach = (thigh: number, shin: number) =>
  thighLength * Math.cos(thigh) + shinLength * Math.cos(thigh + shin) + soleBelow

// Where each joint's turned to for a pose, from hanging or standing straight: the
// thighs and the knees' bend, the upper arms and the elbows' bend, the head, the lean
// at the hips and a hop. Angles are clockwise, so forward is negative for an arm or a
// thigh, and an elbow or a knee bends the other way to each other
type Pose = {
  thighs: [number, number], knees: [number, number],
  arms: [number, number], elbows: [number, number],
  head: number, lean: number, hop: number,
}

const createFigure = (look: Look, holdable: Holdable = {things: {}, flames: {}}) => {
  const {tone, outfit} = look
  const root = new Container()
  const shadow = new Graphics().ellipse(0, 0, 15, 3.2).fill({color: 0x000000, alpha: 0.28})
  // Everything that rises and falls as they walk or hop, over the shadow that stays on
  // the floor
  const bobbing = new Container()
  root.addChild(shadow, bobbing)
  const arm = (shapes: ReturnType<typeof armShapes>) => {
    const upper = part(shapes.upper, shoulder)
    const lower = part(shapes.lower, elbow, shoulder)
    upper.addChild(lower)
    return {upper, lower}
  }
  const leg = (shapes: ReturnType<typeof legShapes>) => {
    const thigh = part(shapes.thigh, hip)
    const shin = part(shapes.shin, knee, hip)
    const foot = part(shapes.foot, ankle, knee)
    thigh.addChild(shin)
    shin.addChild(foot)
    return {thigh, shin, foot}
  }
  const arms = [arm(armShapes(outfit.arms[0], tone)), arm(armShapes(outfit.arms[1], tone))]
  const legs = outfit.legs?.map(shapes => leg(legShapes(shapes, tone)))
  const feet = outfit.feet?.map(colour => part([sandal(colour)]))
  const lower = part(outfit.lower, hip)
  const body = part(outfit.body, hip)
  const head = part(headShapes(tone, look.hair), neck)
  const held = putInHand(holdable)
  arms[1].lower.addChild(held.holder)
  let holding: string | undefined
  bobbing.addChild(
    arms[0].upper, ...(legs ?? []).map(({thigh}) => thigh), ...(feet ?? []), lower, body, head, arms[1].upper,
  )
  // Every part that moves, in the same order in every figure of the same look, for a
  // copy to take the same pose
  const moving = [
    bobbing, ...arms.flatMap(({upper, lower: forearm}) => [upper, forearm]),
    ...(legs ?? []).flatMap(({thigh, shin, foot}) => [thigh, shin, foot]),
    ...(feet ?? []), lower, body, head, held.holder, ...Object.values(held.things),
    ...Object.values(held.flames),
  ]

  // How each joint's turned now, eased towards where the pose wants it
  const now: Pose = {thighs: [0, 0], knees: [0, 0], arms: [0, 0], elbows: [-0.15, -0.15], head: 0, lean: 0, hop: 0}
  // How far through a stride they are, from 0 to 2π, the front leg's half a stride on
  // from the back one's, and how much they're walking, eased in and out
  let phase = Math.random() * Math.PI * 2
  let walking = 0
  let time = Math.random() * 10
  let action: Action = "idle"

  // Where a joint ends up with the body leant over at the hips, and so how far the
  // part on it turns too
  const leant = (container: Container, joint: PointData, turn: number) => {
    const dx = joint.x - hip.x
    const dy = joint.y - hip.y
    const cos = Math.cos(now.lean)
    const sin = Math.sin(now.lean)
    container.position.set(hip.x + dx * cos - dy * sin, hip.y + dx * sin + dy * cos)
    container.rotation = now.lean + turn
  }

  // A walking stride for one leg, at a point in it. From 0 to π the foot's on the
  // floor, taking the weight, as the thigh goes from forward to back, the knee nearly
  // straight; from π to 2π it swings through, the knee bending most just after the toe
  // leaves the floor, and straightening to reach forward for the next step. The arm on
  // the other side swings with it, forward as it does, the elbow bending a little more
  // as the arm comes forward
  const stride = (at: number) => {
    const forward = Math.cos(at)
    const through = Math.max(0, -Math.sin(at - 0.35))
    return {
      thigh: -0.38 * forward,
      knee: 0.08 + 1.05 * through ** 1.4,
      arm: -0.3 * forward,
      elbow: -(0.2 + 0.32 * Math.max(0, forward)),
    }
  }

  const pose = (): Pose => {
    const back = stride(phase)
    const front = stride(phase + Math.PI)
    const w = walking
    const sway = Math.sin(time * 1.3) * 0.04
    const target: Pose = {
      thighs: [back.thigh * w, front.thigh * w],
      knees: [0.04 + (back.knee - 0.04) * w, 0.04 + (front.knee - 0.04) * w],
      // Each arm swings with the leg on the other side
      arms: [front.arm * w + sway, back.arm * w - sway],
      elbows: [-0.15 + (front.elbow + 0.15) * w, -0.15 + (back.elbow + 0.15) * w],
      head: 0,
      lean: 0.04 * w,
      hop: 0,
    }
    const both = (a: number, b: number): [number, number] => [a, b]
    if (action === "cheer") {
      // Arms up, waving from the elbows, and bouncing on the toes
      target.arms = both(-2.6, -2.75)
      target.elbows = both(-0.25 + Math.sin(time * 9) * 0.35, -0.25 - Math.sin(time * 9) * 0.35)
      target.head = -0.15
      target.hop = Math.abs(Math.sin(time * 5.5)) * 4
      target.knees = both(0.15 + target.hop * 0.05, 0.15 + target.hop * 0.05)
    } else if (action === "clap") {
      // Forearms up in front of the chest, the hands coming together and apart
      const clap = Math.abs(Math.sin(time * 7)) * 0.35
      target.arms = both(-0.45, -0.55)
      target.elbows = both(-1.35 + clap, -1.35 - clap)
      target.head = -0.08
    } else if (action === "startle") {
      // Hands to the ears, leaning back from it
      target.arms = both(-2.5, -2.6)
      target.elbows = both(-2.1, -2.1)
      target.lean = -0.12
      target.hop = 2
    } else if (action === "namaste") {
      // Hands together in front of the chest, the head bowed a little
      target.arms = both(-0.3, -0.35)
      target.elbows = both(-1.8, -1.8)
      target.lean = 0.12
      target.head = 0.12
    } else if (action === "bend") {
      // Bending at the hips and the knees to reach the floor in front of them
      target.lean = 0.75
      target.thighs = both(-0.35, -0.6)
      target.knees = both(0.85, 1.15)
      target.arms = both(-0.25, -0.75)
      target.elbows = both(-0.2, -0.15)
      target.head = 0.15
    } else if (action === "carry") {
      // The diya held out in front, the forearm level
      target.arms[1] = -0.35
      target.elbows[1] = -1.15
    } else if (action === "wave") {
      // The near hand up beside the head, waving from the elbow
      target.arms[1] = -2.3
      target.elbows[1] = -0.5 + Math.sin(time * 8) * 0.45
      target.head = -0.06
    } else if (action === "talk") {
      target.arms[1] = -0.3 + Math.sin(time * 2.1) * 0.1
      target.elbows[1] = -1 + Math.sin(time * 4.2) * 0.35
      target.head = Math.sin(time * 2.1) * 0.06
    } else if (typeof action === "object" && "lookUp" in action) {
      // The head tipped back towards it, as far as a neck goes, leaning back a little,
      // and cheering or clapping, or not
      const at = root.parent ? root.toLocal(action.lookUp, root.parent) : action.lookUp
      const angle = Math.atan2(at.y - neck.y, Math.abs(at.x - neck.x))
      target.head = Math.max(-0.8, Math.min(0, angle * 0.7))
      target.lean = -0.06
      if (action.with === "cheer") {
        target.arms = both(-2.6, -2.75)
        target.elbows = both(-0.25 + Math.sin(time * 9) * 0.35, -0.25 - Math.sin(time * 9) * 0.35)
        target.hop = Math.abs(Math.sin(time * 5.5)) * 3
      } else if (action.with === "clap") {
        const clap = Math.abs(Math.sin(time * 7)) * 0.35
        target.arms = both(-0.45, -0.55)
        target.elbows = both(-1.35 + clap, -1.35 - clap)
      }
    } else if (typeof action === "object") {
      // An arm out straight towards it, and the head turned up to it. The point's in
      // the root's parent, and they're turned to face it already
      const at = root.parent ? root.toLocal(action.point, root.parent) : action.point
      const angle = Math.atan2(at.y - shoulder.y, Math.abs(at.x - shoulder.x))
      target.arms[1] = Math.min(-0.3, angle - Math.PI / 2)
      target.elbows[1] = -0.05
      target.head = Math.max(-0.45, Math.min(0.2, angle * 0.5))
    }
    return target
  }

  return {
    root,
    size: look.size,
    setAction(next: Action) {
      action = next
    },
    action: () => action,
    moving,
    // Takes the same pose as another figure of the same look, where it is
    copyPose(from: {root: Container, moving: Container[]}) {
      root.position.copyFrom(from.root.position)
      root.scale.copyFrom(from.root.scale)
      moving.forEach((container, idx) => {
        const source = from.moving[idx]
        container.position.copyFrom(source.position)
        container.scale.copyFrom(source.scale)
        container.rotation = source.rotation
        container.visible = source.visible
      })
    },
    // Shows what's in their hand, or nothing
    carrying(thing?: string) {
      holding = thing
      Object.keys(held.things).forEach(key => held.things[key].visible = key === thing)
    },
    holding: () => holding,
    // Where the flame of what's in their hand is, in the root's parent, if it has one
    flameAt(into: PointData) {
      const flame = holding && held.flames[holding]
      if (!flame) {
        return undefined
      }
      const point = flame.toGlobal({x: 0, y: -6})
      const local = root.parent?.toLocal(point) ?? point
      into.x = local.x
      into.y = local.y
      return into
    },
    // Moves the pose on by a frame, having walked a distance in their own units, at a
    // speed from 0 (standing) to 1 (a full stride), which sets how long their steps are.
    // A stride's two steps are as long as the legs reach, so the foot on the floor
    // stays put as they go
    update(dt: number, distance: number, speed: number) {
      time += dt
      walking += (Math.min(1, speed) - walking) * (1 - Math.exp(-6 * dt))
      const step = 2 * (thighLength + shinLength) * Math.sin(0.32 * Math.max(walking, 0.3))
      phase = (phase + distance / (2 * step) * Math.PI * 2) % (Math.PI * 2)
      const target = pose()
      const ease = 1 - Math.exp(-easeRate * dt)
      const towards = (from: number, to: number) => from + (to - from) * ease
      now.thighs = [towards(now.thighs[0], target.thighs[0]), towards(now.thighs[1], target.thighs[1])]
      now.knees = [towards(now.knees[0], target.knees[0]), towards(now.knees[1], target.knees[1])]
      now.arms = [towards(now.arms[0], target.arms[0]), towards(now.arms[1], target.arms[1])]
      now.elbows = [towards(now.elbows[0], target.elbows[0]), towards(now.elbows[1], target.elbows[1])]
      now.head = towards(now.head, target.head)
      now.lean = towards(now.lean, target.lean)
      now.hop = towards(now.hop, target.hop)
      if (legs) {
        legs.forEach(({thigh, shin, foot}, idx) => {
          thigh.rotation = now.thighs[idx]
          shin.rotation = now.knees[idx]
          // The foot's kept flat on the floor, its toes dropping a little as it swings
          // through
          const through = walking * Math.max(0, -Math.sin(phase + idx * Math.PI - 0.35)) * 0.35
          foot.rotation = -(now.thighs[idx] + now.knees[idx]) + through
        })
        // The body's as high as the longer leg reaches, so the foot taking the weight
        // stays on the floor and they rise and fall as they step
        const reach = Math.max(legReach(now.thighs[0], now.knees[0]), legReach(now.thighs[1], now.knees[1]))
        bobbing.y = -hip.y - reach - now.hop
      } else {
        // Under a long skirt, the feet step out from under its hem in turn, and it sways
        feet?.forEach((foot, idx) => {
          const at = phase + idx * Math.PI
          foot.x = -Math.cos(at) * 5.5 * walking
          foot.y = -Math.max(0, Math.sin(at)) * 1.6 * walking
        })
        bobbing.y = -Math.abs(Math.sin(phase)) * 1.2 * walking - now.hop
        lower.rotation = Math.sin(phase * 2) * 0.015 * walking
      }
      leant(body, hip, 0)
      leant(head, neck, now.head)
      arms.forEach(({upper, lower: forearm}, idx) => {
        leant(upper, shoulder, now.arms[idx])
        forearm.rotation = now.elbows[idx]
      })
      // What's held stays upright, and its flame flickers
      held.holder.rotation = -(arms[1].upper.rotation + arms[1].lower.rotation)
      const flicker = {x: 1 + Math.sin(time * 23) * 0.08, y: 1 + Math.sin(time * 17) * 0.12}
      held.flameSizes.forEach((size, flame) => flame.scale.set(flicker.x * size, flicker.y * size))
    },
    destroy() {
      root.destroy({children: true})
    },
  }
}

type Figure = ReturnType<typeof createFigure>

export {beard, black, createFigure, glasses, grey, look, moustache, shade, tones, white}
export type {Action, Arm, Figure, HairStyle, Holdable, Leg, Look, Outfit, Role, Shape, Tone}
