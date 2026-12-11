"""Draws Christmas's decorations besides the tree and its ornaments: a string of lights
for a tree, a wreath and bells for the house, Santa, a reindeer and a sleigh for the
porch, the snowman's parts, built up a step at a time, and the side rail's icons for the
outdoor decorations and the snowman.

Each is drawn by day, in flat colours lit from the left, as the tree is, and the night
darkens it in the game. The snowman's parts are each drawn in the same canvas, where
they go on the finished snowman, so they're put together by putting them all at the same
place; where each one is in it, to show it on its own, is written beside them as
snowman.json, as src/festivals/christmas/snowman.ts reads it.

Usage: python3 scripts/art/christmas-decor.py
"""
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public/sprites/christmas/decor"
ICONS = ROOT / "public/sprites/icons"
PARTS_JSON = ROOT / "src/festivals/christmas/snowman.json"

# Drawn this many times their canvas's size, so they're sharp close up
SCALE = 3

RED = "#d62f2f"
RED_DARK = "#a31f22"
WHITE = "#f7f7f2"
FUR_SHADE = "#d9dde6"
GOLD = "#f2bf3a"
GOLD_DARK = "#c48f1c"
FIR = "#2f8a46"
FIR_DARK = "#1e6a34"
BERRY = "#d8262f"
SKIN = "#f2c3a0"
BLACK = "#24222a"
BROWN = "#8a5a32"
BROWN_DARK = "#5e3a1c"
BROWN_LIGHT = "#c49464"
SNOW = "#f4f7fc"
SNOW_SHADE = "#cdd8ea"
COAL = "#26252b"
CARROT = "#f07a1e"
STICK = "#6b4325"
SCARF = "#d93a3a"
SCARF_STRIPE = "#f2f2f2"


def svg(width, height, body, note):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" '
            f'width="{width * SCALE}" height="{height * SCALE}">\n  <!-- {note} -->\n{body}\n</svg>\n')


def circle(cx, cy, r, fill, extra=""):
    return f'  <circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{fill}"{extra}/>\n'


def ellipse(cx, cy, rx, ry, fill, extra=""):
    return f'  <ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{fill}"{extra}/>\n'


def rect(x, y, w, h, fill, extra=""):
    return f'  <rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{fill}"{extra}/>\n'


def path(d, fill, extra=""):
    return f'  <path d="{d}" fill="{fill}"{extra}/>\n'


def stroke(d, colour, width, extra=""):
    return f'  <path d="{d}" fill="none" stroke="{colour}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"{extra}/>\n'


def poly(points, fill, extra=""):
    pts = " ".join(f"{x:.1f},{y:.1f}" for x, y in points)
    return f'  <polygon points="{pts}" fill="{fill}"{extra}/>\n'


def tree_lights():
    """A string of lights, coiled up, its bulbs in five colours: 120 by 120"""
    colours = ["#ffd23f", "#ff5f5f", "#6fb7ff", "#7dff9a", "#ffffff"]
    b = stroke("M14 70C30 30 90 30 104 62C116 92 60 108 34 90C14 76 40 48 66 54C92 60 86 84 62 80",
               "#2c3a2e", 3.5)
    t = 0
    points = [(16, 64), (30, 40), (54, 32), (80, 36), (100, 52), (106, 76), (92, 96), (66, 102),
              (40, 94), (26, 76), (40, 56), (62, 54), (84, 66), (70, 80)]
    for k, (x, y) in enumerate(points):
        colour = colours[k % len(colours)]
        b += circle(x, y, 9, colour, ' fill-opacity="0.28"')
        b += f'  <ellipse cx="{x:.1f}" cy="{y + 1:.1f}" rx="4.2" ry="6" fill="{colour}" transform="rotate({(k * 47) % 360} {x:.1f} {y:.1f})"/>\n'
        t += 1
    return svg(120, 120, b, "A string of lights for a tree, coiled up, its bulbs in five colours")


def wreath_body(cx, cy, r):
    b = circle(cx, cy, r, FIR_DARK)
    for k in range(18):
        a = 2 * math.pi * k / 18
        b += ellipse(cx + math.cos(a) * r * 0.78, cy + math.sin(a) * r * 0.78, r * 0.3, r * 0.17,
                     FIR if k % 2 else "#3a9c52", f' transform="rotate({math.degrees(a) + 90:.0f} {cx + math.cos(a) * r * 0.78:.1f} {cy + math.sin(a) * r * 0.78:.1f})"')
    b += circle(cx, cy, r * 0.5, "none")
    for k in range(7):
        a = 2 * math.pi * k / 7 + 0.5
        b += circle(cx + math.cos(a) * r * 0.74, cy + math.sin(a) * r * 0.74, r * 0.09, BERRY)
    return b


def wreath():
    """A fir wreath with red berries and a red bow at its foot: 120 by 140, held by the
    middle of its ring, at (60, 60)"""
    b = '  <mask id="hole"><rect width="120" height="140" fill="white"/><circle cx="60" cy="60" r="25" fill="black"/></mask>\n'
    b += '  <g mask="url(#hole)">\n' + wreath_body(60, 60, 50) + "  </g>\n"
    # The bow, its loops and tails
    b += path("M60 100L34 86Q26 100 34 114Z", RED)
    b += path("M60 100L86 86Q94 100 86 114Z", RED)
    b += path("M56 102L42 136L52 132L58 106Z", RED_DARK)
    b += path("M64 102L78 136L68 132L62 106Z", RED_DARK)
    b += circle(60, 100, 7, RED_DARK)
    return svg(120, 140, b, "A fir wreath with red berries and a bow, held by the middle of its ring")


def bell(cx, top, w, h, tilt):
    return (f'  <g transform="rotate({tilt} {cx} {top})">\n'
            + path(f"M{cx - w * 0.18} {top + 4}Q{cx - w * 0.42} {top + h * 0.2} {cx - w * 0.4} {top + h * 0.62}"
                   f"Q{cx - w * 0.44} {top + h * 0.8} {cx - w * 0.55} {top + h * 0.88}"
                   f"L{cx + w * 0.55} {top + h * 0.88}Q{cx + w * 0.44} {top + h * 0.8} {cx + w * 0.4} {top + h * 0.62}"
                   f"Q{cx + w * 0.42} {top + h * 0.2} {cx + w * 0.18} {top + 4}Z", GOLD)
            + path(f"M{cx + w * 0.1} {top + 8}Q{cx + w * 0.32} {top + h * 0.3} {cx + w * 0.3} {top + h * 0.62}"
                   f"Q{cx + w * 0.34} {top + h * 0.8} {cx + w * 0.46} {top + h * 0.88}L{cx + w * 0.55} {top + h * 0.88}"
                   f"Q{cx + w * 0.44} {top + h * 0.8} {cx + w * 0.4} {top + h * 0.62}Q{cx + w * 0.42} {top + h * 0.2} {cx + w * 0.18} {top + 4}Z",
                   GOLD_DARK)
            + rect(cx - w * 0.58, top + h * 0.86, w * 1.16, h * 0.08, GOLD_DARK, ' rx="3"')
            + circle(cx, top + h * 0.98, w * 0.12, GOLD_DARK)
            + "  </g>\n")


def bells():
    """Two gold bells hung from a red bow with holly: 120 by 120, held by the bow, at
    (60, 22)"""
    b = bell(40, 28, 44, 80, 14) + bell(80, 28, 44, 80, -14)
    for dx in (-1, 1):
        b += path(f"M60 24Q{60 + dx * 18} 0 {60 + dx * 30} 12Q{60 + dx * 26} 26 60 24Z", FIR)
    b += path("M60 22L38 10Q30 22 38 34Z", RED)
    b += path("M60 22L82 10Q90 22 82 34Z", RED)
    b += circle(60, 22, 6, RED_DARK)
    for x, y in ((52, 14), (60, 10), (68, 14)):
        b += circle(x, y, 3.2, BERRY)
    return svg(120, 120, b, "Two gold bells hung from a red bow with holly, held by the bow")


def santa():
    """Santa Claus standing, waving, his sack over his shoulder: 200 by 300, standing on
    the middle of his bottom edge"""
    b = ""
    # The sack, behind him
    b += path("M118 120Q170 100 178 150Q186 200 140 204Q118 196 120 150Z", BROWN_LIGHT)
    b += path("M150 112Q176 120 178 150Q182 190 150 202Q168 160 150 112Z", BROWN)
    b += stroke("M118 122Q130 112 146 112", BROWN_DARK, 4)
    # Boots and legs
    b += path("M64 256L96 256L96 296L56 296Q52 284 64 280Z", BLACK)
    b += path("M104 256L136 256L144 280Q148 296 140 296L104 296Z", BLACK)
    b += rect(66, 210, 30, 52, RED_DARK)
    b += rect(104, 210, 30, 52, RED)
    b += rect(60, 252, 40, 10, WHITE, ' rx="4"')
    b += rect(100, 252, 40, 10, WHITE, ' rx="4"')
    # His coat, round, with white fur down its front and round its hem
    b += path("M100 96Q46 100 46 160Q44 210 56 226L144 226Q156 210 154 160Q154 100 100 96Z", RED)
    b += path("M100 96Q154 100 154 160Q156 210 144 226L118 226Q138 190 132 140Q126 106 100 96Z", RED_DARK, ' opacity="0.45"')
    b += rect(52, 216, 96, 16, WHITE, ' rx="7"')
    b += rect(93, 120, 14, 100, WHITE)
    # His belt and its buckle
    b += rect(48, 172, 104, 14, BLACK)
    b += rect(88, 168, 24, 22, "none", f' stroke="{GOLD}" stroke-width="5" rx="2"')
    # The arm holding the sack, and the one waving
    b += path("M140 118Q164 116 160 140L150 146Q146 132 134 132Z", RED)
    b += circle(156, 146, 9, WHITE)
    b += path("M58 128Q30 108 30 72L46 68Q46 98 70 112Z", RED)
    b += rect(26, 60, 24, 12, WHITE, ' rx="5"')
    b += circle(38, 52, 11, WHITE)
    # His face, beard and hat
    b += circle(100, 70, 26, SKIN)
    b += path("M70 66Q70 132 100 138Q130 132 130 66Q120 88 100 88Q80 88 70 66Z", WHITE)
    b += path("M100 138Q130 132 130 66Q126 82 116 86Q124 116 100 138Z", FUR_SHADE)
    b += path("M84 90Q100 82 116 90Q100 100 84 90Z", WHITE)
    b += circle(100, 80, 6, "#f08a7a")
    b += circle(90, 68, 3, BLACK)
    b += circle(110, 68, 3, BLACK)
    b += path("M80 58Q84 50 96 56", "none", f' stroke="{WHITE}" stroke-width="5" stroke-linecap="round"')
    b += path("M120 58Q116 50 104 56", "none", f' stroke="{WHITE}" stroke-width="5" stroke-linecap="round"')
    b += path("M72 48Q80 6 128 14Q150 20 152 46Q140 30 128 34Q124 40 128 48Z", RED)
    b += circle(152, 50, 10, WHITE)
    b += rect(68, 40, 64, 14, WHITE, ' rx="7"')
    return svg(200, 300, b, "Santa Claus standing, waving, his sack over his shoulder, standing on the middle of his bottom edge")


def reindeer():
    """A reindeer standing, facing left, with antlers and a red harness with a bell: 260
    by 240, standing on the middle of its bottom edge"""
    b = ""
    # Legs, the far ones darker
    for x, shade in ((86, BROWN_DARK), (172, BROWN_DARK), (70, BROWN), (188, BROWN)):
        b += rect(x, 146, 14, 84, shade, ' rx="6"')
        b += rect(x - 1, 222, 16, 14, BLACK, ' rx="4"')
    # Body, belly and tail
    b += ellipse(130, 136, 82, 40, BROWN)
    b += ellipse(130, 154, 60, 20, BROWN_LIGHT)
    b += ellipse(212, 116, 12, 9, WHITE)
    # Neck and head
    b += path("M76 128Q50 110 50 70L82 62Q84 100 104 112Z", BROWN)
    b += ellipse(54, 62, 30, 20, BROWN)
    b += ellipse(30, 70, 16, 12, BROWN_LIGHT)
    b += circle(18, 68, 7, BERRY)
    b += circle(54, 54, 4, BLACK)
    b += ellipse(76, 44, 12, 6, BROWN_DARK, ' transform="rotate(-30 76 44)"')
    # Antlers
    for dx, shade in ((0, BROWN_DARK), (16, "#7a5232")):
        b += stroke(f"M{58 + dx} 44Q{50 + dx} 20 {64 + dx} 4M{56 + dx} 28L{40 + dx} 16M{60 + dx} 16L{78 + dx} 8M{54 + dx} 36L{38 + dx} 32",
                    shade, 5)
    # The harness and its bell
    b += stroke("M66 96Q84 118 104 106", RED, 9)
    b += stroke("M96 104L150 100", RED, 8)
    b += circle(84, 114, 7, GOLD)
    b += circle(84, 117, 2, GOLD_DARK)
    return svg(260, 240, b, "A reindeer standing, facing left, with antlers and a red harness with a bell, standing on the middle of its bottom edge")


def sleigh():
    """Santa's sleigh, red with gold scrolls, on gold runners, presents piled in the back:
    320 by 200, standing on the middle of its bottom edge"""
    b = ""
    # Presents piled in the back
    for x, y, w, h, colour, ribbon in ((178, 40, 54, 50, "#3a7bd5", GOLD), (226, 30, 50, 60, "#2f9e4f", RED),
                                       (204, 18, 40, 30, "#f2c94c", RED)):
        b += rect(x, y, w, h, colour)
        b += rect(x + w / 2 - 4, y, 8, h, ribbon)
        b += rect(x, y + h * 0.4, w, 7, ribbon)
    # The body, its curling front and high back
    b += path("M40 74Q20 70 24 96Q28 120 60 126L80 150L270 150Q300 150 300 112L300 50Q300 30 280 32L268 34L268 92L96 92Q84 70 40 74Z", RED)
    b += path("M96 92L268 92L268 34L280 32Q300 30 300 50L300 112Q300 150 270 150L80 150L74 140L262 140Q284 136 286 112L286 104L96 104Z", RED_DARK, ' opacity="0.6"')
    # Its seat, and gold scrolls along it
    b += rect(150, 70, 110, 26, RED_DARK, ' rx="8"')
    b += stroke("M40 82Q30 94 44 104Q58 108 58 94Q56 86 48 90", GOLD, 5)
    b += stroke("M110 126Q140 112 170 126Q200 140 230 126Q256 114 278 126", GOLD, 5)
    b += stroke("M286 52Q296 70 284 86", GOLD, 5)
    # Runners, on struts
    for x in (110, 236):
        b += rect(x, 150, 10, 30, GOLD_DARK)
    b += stroke("M8 160Q2 186 30 186L292 186Q312 186 312 170", GOLD, 9)
    b += stroke("M8 160Q4 150 16 148", GOLD, 7)
    return svg(320, 200, b, "Santa's sleigh, red with gold scrolls, on gold runners, presents piled in the back, standing on the middle of its bottom edge")


# The snowman, built from its parts, each drawn where it goes in a 200 by 340 canvas, and
# standing on the middle of the canvas's bottom edge, at (100, 334)
SNOWMAN = (200, 340)


def snowball(cx, cy, r):
    return (circle(cx, cy, r, SNOW)
            + path(f"M{cx + r * 0.2:.1f} {cy - r * 0.98:.1f}A{r} {r} 0 0 1 {cx - r * 0.55:.1f} {cy + r * 0.83:.1f}"
                   f"A{r * 0.95:.1f} {r * 0.95:.1f} 0 0 0 {cx + r * 0.2:.1f} {cy - r * 0.98:.1f}Z", SNOW_SHADE, ' opacity="0.9"')
            + ellipse(cx - r * 0.35, cy - r * 0.4, r * 0.28, r * 0.18, "#ffffff", f' opacity="0.8" transform="rotate(-35 {cx - r * 0.35:.1f} {cy - r * 0.4:.1f})"'))


def snowman_parts():
    """Each part, as (name, body, crop): what's drawn, and the box round it in the canvas"""
    parts = []
    parts.append(("base", snowball(100, 262, 70) + ellipse(100, 332, 64, 6, SNOW_SHADE), (28, 190, 144, 148)))
    parts.append(("middle", snowball(100, 160, 50), (48, 108, 104, 104)))
    parts.append(("head", snowball(100, 80, 36), (62, 42, 76, 76)))
    eyes = circle(87, 72, 4.8, COAL) + circle(113, 72, 4.8, COAL)
    for k in range(5):
        a = math.pi * (0.25 + 0.5 * k / 4)
        eyes += circle(100 + math.cos(a) * 16, 86 + math.sin(a) * 10, 2.4, COAL)
    parts.append(("eyes", eyes, (80, 64, 40, 36)))
    parts.append(("nose", path("M99 80L134 88L99 89Z", CARROT) + path("M99 85L134 88L99 89Z", "#c95c12"),
                  (96, 76, 42, 16)))
    buttons = "".join(circle(100, y, 5.5, COAL) for y in (138, 160, 182))
    parts.append(("buttons", buttons, (92, 130, 16, 60)))
    arms = (stroke("M58 150L14 112M30 126L16 132M24 120L22 104", STICK, 5)
            + stroke("M142 150L186 108M170 124L186 128M178 116L176 98", STICK, 5))
    parts.append(("arms", arms, (8, 92, 184, 64)))
    scarf = (path("M66 112Q100 128 134 112L136 126Q100 142 64 126Z", SCARF)
             + path("M112 124L126 170L140 166L126 120Z", SCARF)
             + rect(113, 150, 18, 5, SCARF_STRIPE, ' transform="rotate(-18 122 152)"')
             + rect(116, 160, 18, 5, SCARF_STRIPE, ' transform="rotate(-18 125 162)"')
             + path("M74 120L80 130M90 124L94 134M106 124L108 134M120 120L124 130", "none",
                    f' stroke="{SCARF_STRIPE}" stroke-width="3"'))
    parts.append(("scarf", scarf, (60, 108, 84, 66)))
    hat = (ellipse(100, 50, 42, 8, BLACK)
           + rect(74, 8, 52, 42, BLACK, ' rx="3"')
           + rect(74, 36, 52, 9, RED)
           + rect(108, 10, 12, 36, "#3a3842", ' opacity="0.6"'))
    parts.append(("hat", hat, (56, 6, 88, 54)))
    return parts


def icon_snowman():
    """The side rail's icon for the snowman: 64 by 64"""
    b = (circle(32, 46, 14, SNOW) + circle(32, 26, 10, SNOW) + circle(32, 46, 14, "none", f' stroke="{SNOW_SHADE}" stroke-width="2"')
         + rect(23, 6, 18, 10, BLACK, ' rx="1"') + rect(19, 15, 26, 3, BLACK, ' rx="1.5"')
         + circle(28, 24, 1.6, COAL) + circle(36, 24, 1.6, COAL) + path("M32 27L41 29L32 30Z", CARROT)
         + path("M22 33Q32 38 42 33L42 37Q32 42 22 37Z", SCARF)
         + circle(32, 42, 1.6, COAL) + circle(32, 48, 1.6, COAL)
         + stroke("M19 40L8 31M47 40L57 31", STICK, 2.5))
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">\n  <!-- A snowman, with a hat, a scarf and a carrot nose -->\n{b}</svg>\n'


def icon_wreath():
    """The side rail's icon for the outdoor decorations: a wreath, 64 by 64"""
    b = '  <mask id="hole"><rect width="64" height="64" fill="white"/><circle cx="32" cy="28" r="10" fill="black"/></mask>\n'
    b += '  <g mask="url(#hole)">\n' + wreath_body(32, 28, 21) + "  </g>\n"
    b += path("M32 46L20 39Q16 46 20 53Z", RED) + path("M32 46L44 39Q48 46 44 53Z", RED)
    b += path("M30 47L24 61L29 59L32 48Z", RED_DARK) + path("M34 47L40 61L35 59L32 48Z", RED_DARK)
    b += circle(32, 46, 3.5, RED_DARK)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">\n  <!-- A fir wreath with a red bow, for the outdoor decorations -->\n{b}</svg>\n'


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    drawings = {
        "tree-lights.svg": tree_lights(),
        "wreath.svg": wreath(),
        "bells.svg": bells(),
        "santa.svg": santa(),
        "reindeer.svg": reindeer(),
        "sleigh.svg": sleigh(),
    }
    crops = {}
    for name, body, crop in snowman_parts():
        drawings[f"snowman-{name}.svg"] = svg(*SNOWMAN, body, f"The snowman's {name}, drawn where it goes on the finished snowman, which stands at (100, 334)")
        crops[name] = {"x": crop[0], "y": crop[1], "width": crop[2], "height": crop[3]}
    for name, drawing in drawings.items():
        (OUT / name).write_text(drawing)
    (ICONS / "snowman.svg").write_text(icon_snowman())
    (ICONS / "wreath.svg").write_text(icon_wreath())
    PARTS_JSON.write_text(json.dumps({"canvas": {"width": SNOWMAN[0], "height": SNOWMAN[1]}, "stands": {"x": 100, "y": 334},
                                      "parts": crops}, indent=2) + "\n")
    print(f"Wrote {len(drawings)} drawings to {OUT}, two icons to {ICONS}, and the snowman's parts to {PARTS_JSON}")


if __name__ == "__main__":
    main()
