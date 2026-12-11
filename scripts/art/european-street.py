"""Draws Christmas's street, a snowy European one, by night: its six houses, the snowy
hills in front of the town, and the old town's skyline behind, in two layers.

Each house stands on the same footprint as the Diwali street's house in its place
(public/sprites/house.svg, and scripts/art/houses.py's), with its porch floor, front door
and eaves just where that one's are, as the game finds them by src/core/street.ts and
src/core/background.ts. So they're drawn to fit those, not printed for them. The
skyline is laid out as public/sprites/backgrounds/skyline-near.svg and skyline-far.svg
are, as src/core/skyline.ts and skylineLights.ts read them: each building a group named
"Building" with a "Body" rectangle, and its windows in paths named "Windows", lit ones
in the near layer the colour skyline.ts looks for.

Each house is drawn twice: decorated for Christmas, with a wreath on its door, a tree lit
in the room behind it, fir in its window boxes and garlands, as the neighbours' are, and
bare, in bare/, for the player's own house, which they decorate themselves.

Usage: python3 scripts/art/european-street.py public/sprites/christmas/street
"""
import math
import random
import sys
from pathlib import Path

# Whether the houses being drawn are decorated for Christmas, or bare
decorated = True

# By night, in the snow: walls of pale plaster and dark timber, slate roofs under snow,
# and windows lit gold, as the Diwali street's are
LIT = "#FFC94A"
LIT_ROOM = "#FFE08A"
PLASTER = "#5a5366"
PLASTER_2 = "#625a6e"
PLASTER_SHADE = "#4a4456"
STONE = "#4d4a5c"
STONE_LINE = "#3e3b4c"
TIMBER = "#2b2129"
TIMBER_2 = "#352830"
FRAME = "#2a2230"
SLATE = "#2c3045"
SLATE_LINE = "#252839"
SNOW = "#cdd8ec"
SNOW_SHADE = "#a3b2cf"
SNOW_EDGE = "#e9effa"
SHUTTER_GREEN = "#2f4a45"
SHUTTER_RED = "#5a2a32"
SHUTTER_BLUE = "#2e3f5e"
WOOD = "#4a3328"
WOOD_DARK = "#3a271f"
FLOOR = "#6d7590"
FLOOR_LINE = "#5a6179"
STEP = "#4b5068"
WREATH = "#2f5a3e"
WREATH_DARK = "#24472f"
BERRY = "#c8323a"
CHIMNEY = "#4a3f4c"


def rect(x, y, w, h, fill, extra=""):
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{fill}"{extra}/>'


def poly(points, fill, extra=""):
    return f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in points)}" fill="{fill}"{extra}/>'


def path(d, fill, extra=""):
    return f'<path d="{d}" fill="{fill}"{extra}/>'


def line(x1, y1, x2, y2, stroke, width=1.5):
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{stroke}" stroke-width="{width}"/>'


def circle(cx, cy, r, fill, extra=""):
    return f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{fill}"{extra}/>'


def snow_cap(x1, x2, y, depth, rng, drips=True):
    """A soft lip of snow lying along an edge from x1 to x2 at y, bulging over it, with
    now and then an icicle hanging under it"""
    width = x2 - x1
    bumps = max(3, int(width / 26))
    d = [f"M{x1 - 2:.1f} {y + 1:.1f}"]
    for i in range(bumps):
        a = x1 + width * i / bumps
        b = x1 + width * (i + 1) / bumps
        lift = depth * (0.8 + 0.4 * rng.random())
        d.append(f"Q{(a + b) / 2:.1f} {y - lift:.1f} {b:.1f} {y - depth * 0.35:.1f}")
    d.append(f"L{x2 + 2:.1f} {y + 1:.1f}")
    sag = []
    for i in range(bumps, 0, -1):
        a = x1 + width * i / bumps
        b = x1 + width * (i - 1) / bumps
        sag.append(f"Q{(a + b) / 2:.1f} {y + depth * (0.45 + 0.35 * rng.random()):.1f} {b:.1f} {y + 1:.1f}")
    out = [path(" ".join(d + sag) + "Z", SNOW), path(" ".join(d) + f"L{x2 + 2:.1f} {y - depth * 0.2:.1f}L{x1 - 2:.1f} {y - depth * 0.2:.1f}Z", SNOW_EDGE, ' fill-opacity="0.6"')]
    if drips:
        x = x1 + 10
        while x < x2 - 8:
            if rng.random() < 0.35:
                long = 5 + rng.random() * 9
                out.append(poly([(x - 1.6, y + 2), (x + 1.6, y + 2), (x, y + 2 + long)], SNOW_EDGE, ' fill-opacity="0.85"'))
            x += 9 + rng.random() * 12
    return "".join(out)


def gable_roof(x1, x2, eave, ridge, rng, overhang=14, fill=SLATE):
    """A pitched roof seen from the front, its ridge along the top, under a blanket of
    snow that leaves its lower edge of slates showing"""
    left, right = x1 - overhang, x2 + overhang
    rise = eave - ridge
    out = [poly([(left, eave), (right, eave), (right - rise * 0.35, ridge), (left + rise * 0.35, ridge)], fill)]
    # Rows of slates showing under the snow
    for k in range(1, 3):
        y = eave - k * 7
        t = k * 7 / rise
        out.append(line(left + rise * 0.35 * t, y, right - rise * 0.35 * t, y, SLATE_LINE, 1.2))
    snow_bottom = eave - 16
    t = 16 / rise
    out.append(poly([(left + rise * 0.35 * t, snow_bottom), (right - rise * 0.35 * t, snow_bottom),
                     (right - rise * 0.35, ridge), (left + rise * 0.35, ridge)], SNOW))
    # Shade where the snow curves over, and its soft lower edge
    out.append(poly([(left + rise * 0.35, ridge), (right - rise * 0.35, ridge),
                     (right - rise * 0.35 - 4, ridge + 6), (left + rise * 0.35 + 4, ridge + 6)], SNOW_EDGE))
    out.append(snow_cap(left + rise * 0.35 * t, right - rise * 0.35 * t, snow_bottom, 5, rng, drips=False))
    out.append(snow_cap(left, right, eave, 4, rng))
    return "".join(out)


def front_gable(cx, half, eave, apex, rng, fill=SLATE, wall=PLASTER, timber=True):
    """A gable end facing the street, a triangle of wall under its own roof, snow along
    both slopes"""
    out = [poly([(cx - half, eave), (cx + half, eave), (cx, apex)], wall)]
    if timber:
        out.append(line(cx, apex + 6, cx, eave, TIMBER, 5))
        out.append(line(cx - half * 0.55, eave - (eave - apex) * 0.45, cx + half * 0.55, eave - (eave - apex) * 0.45, TIMBER, 5))
        out.append(line(cx - half * 0.5, eave, cx, eave - (eave - apex) * 0.45, TIMBER, 4))
        out.append(line(cx + half * 0.5, eave, cx, eave - (eave - apex) * 0.45, TIMBER, 4))
    # The roof's edges, as thick boards, under snow
    o = 12
    for side in (-1, 1):
        x0, y0 = cx + side * (half + o), eave + 4
        out.append(poly([(cx, apex - 10), (x0, y0), (x0 - side * 12, y0 + 4), (cx, apex + 4)], fill))
        out.append(poly([(cx, apex - 15), (x0 + side * 2, y0 - 3), (x0 - side * 3, y0 - 1), (cx, apex - 6)], SNOW))
    out.append(circle(cx, apex - 11, 6, SNOW))
    return "".join(out)


def window(x, y, w, h, shutter=None, cross=True, box=False, rng=None):
    """A lit window with a cross of glazing bars, shutters either side if it has them,
    snow on its sill, and a box of fir sprigs under it if it has one"""
    out = []
    if shutter:
        for sx in (x - w * 0.42 - 3, x + w + 3):
            out.append(rect(sx, y, w * 0.42, h, shutter))
            for k in range(1, int(h / 7)):
                out.append(line(sx + 2, y + k * 7, sx + w * 0.42 - 2, y + k * 7, FRAME, 1))
    out.append(rect(x - 3, y - 3, w + 6, h + 6, FRAME))
    out.append(rect(x, y, w, h, LIT))
    out.append(rect(x + 2, y + 2, w - 4, h * 0.35, LIT_ROOM, ' fill-opacity="0.6"'))
    if cross:
        out.append(line(x + w / 2, y, x + w / 2, y + h, FRAME, 3))
        out.append(line(x, y + h * 0.42, x + w, y + h * 0.42, FRAME, 2.5))
    # The sill, with snow on it
    out.append(rect(x - 6, y + h + 2, w + 12, 5, STONE))
    out.append(path(f"M{x - 7:.1f} {y + h + 3:.1f}Q{x + w / 2:.1f} {y + h - 4:.1f} {x + w + 7:.1f} {y + h + 3:.1f}Z", SNOW))
    if box:
        out.append(rect(x - 2, y + h + 7, w + 4, 9, WOOD))
        for k in range(int(w / 7) if decorated else 0):
            px = x + 2 + k * 7
            out.append(poly([(px, y + h + 8), (px + 3.5, y + h - 3), (px + 7, y + h + 8)], WREATH))
        out.append(rect(x - 2, y + h + 6, w + 4, 2.5, SNOW))
    return "".join(out)


def wreath(cx, cy, r=13):
    """A fir wreath with red berries and a bow, for a front door"""
    out = [circle(cx, cy, r, WREATH), circle(cx, cy, r * 0.55, FRAME, ' fill-opacity="0"')]
    for k in range(12):
        a = 2 * math.pi * k / 12
        out.append(circle(cx + math.cos(a) * r * 0.8, cy + math.sin(a) * r * 0.8, r * 0.32, WREATH_DARK if k % 2 else WREATH))
    out.append(circle(cx, cy, r * 0.5, LIT_ROOM))
    for k in range(5):
        a = 2 * math.pi * k / 5 + 0.4
        out.append(circle(cx + math.cos(a) * r * 0.78, cy + math.sin(a) * r * 0.78, 1.8, BERRY))
    out.append(poly([(cx, cy + r * 0.85), (cx - 7, cy + r * 0.85 - 4), (cx - 7, cy + r * 0.85 + 5)], BERRY))
    out.append(poly([(cx, cy + r * 0.85), (cx + 7, cy + r * 0.85 - 4), (cx + 7, cy + r * 0.85 + 5)], BERRY))
    out.append(poly([(cx - 1, cy + r * 0.85), (cx - 6, cy + r * 0.85 + 13), (cx - 2, cy + r * 0.85 + 11)], BERRY))
    out.append(poly([(cx + 1, cy + r * 0.85), (cx + 6, cy + r * 0.85 + 13), (cx + 2, cy + r * 0.85 + 11)], BERRY))
    return "".join(out)


def door(x, y, w, h):
    """An open front door, the warm room beyond with a little tree lit in it and a rug,
    the door swung open inside, a wreath on it, and a lamp over it"""
    leaf = w * 0.3
    out = [
        rect(x - 7, y - 9, w + 14, h + 9, STONE),
        path(f"M{x - 7:.1f} {y - 2:.1f}Q{x + w / 2:.1f} {y - 26:.1f} {x + w + 7:.1f} {y - 2:.1f}Z", STONE),
        rect(x, y, w, h, LIT_ROOM),
        rect(x, y + h * 0.88, w, h * 0.12, "#e8c873"),
        # A little tree in the room, lit
        poly([(x + w * 0.62, y + h * 0.3), (x + w * 0.8, y + h * 0.78), (x + w * 0.44, y + h * 0.78)], "#3f6b4a"),
        rect(x + w * 0.6, y + h * 0.78, w * 0.06, h * 0.06, WOOD),
        circle(x + w * 0.62, y + h * 0.3, 2.2, "#fff2b0"),
        circle(x + w * 0.58, y + h * 0.55, 1.6, BERRY),
        circle(x + w * 0.68, y + h * 0.66, 1.6, "#ffd34a"),
        # And a rug
        rect(x + w * 0.12, y + h * 0.9, w * 0.5, h * 0.05, "#a8423f"),
    ]
    # Bare, the room's only lit, with its rug and no tree
    if not decorated:
        out = out[:4] + out[-1:]
    out += [
        # The door, swung open, with its wreath if it's decorated
        poly([(x, y), (x + leaf, y + 6), (x + leaf, y + h - 4), (x, y + h)], WOOD_DARK),
        line(x + leaf * 0.5, y + 14, x + leaf * 0.5, y + h - 14, WOOD, 2),
        rect(x - 10, y + h, w + 20, 6, STEP),
        rect(x - 10, y + h - 1, w + 20, 3, SNOW),
    ]
    if decorated:
        out.append(wreath(x + leaf * 0.5, y + h * 0.32, min(11, leaf * 0.42)))
    # A lantern on the wall beside it, lit, as its plaque goes over it
    lx, ly = x + w + 16, y + h * 0.28
    out.append(rect(lx - 1.5, ly - 10, 3, 8, FRAME))
    out.append(poly([(lx - 6, ly - 2), (lx + 6, ly - 2), (lx + 5, ly + 12), (lx - 5, ly + 12)], LIT))
    out.append(rect(lx - 7, ly - 4, 14, 3, FRAME))
    out.append(rect(lx - 4, ly + 12, 8, 3, FRAME))
    return "".join(out)


def timber_frame(x, y, w, h, rng, every=46):
    """Half-timbering across a stretch of wall: posts, a rail at the middle, and braces"""
    out = [rect(x, y, w, 5, TIMBER), rect(x, y + h - 5, w, 5, TIMBER), rect(x, y + h * 0.5 - 2.5, w, 5, TIMBER)]
    n = max(1, round(w / every))
    for i in range(n + 1):
        px = x + w * i / n
        out.append(rect(px - 2.5, y, 5, h, TIMBER))
        if i < n:
            nx = x + w * (i + 1) / n
            if (i + int(rng.random() * 2)) % 2 == 0:
                out.append(line(px, y + h * 0.5, nx, y + 3, TIMBER, 4))
            else:
                out.append(line(px, y + 3, nx, y + h * 0.5, TIMBER, 4))
    return "".join(out)


def chimney(x, top, bottom, rng, w=26):
    """A brick chimney on the roof, capped with snow"""
    return "".join([
        rect(x, top, w, bottom - top, CHIMNEY),
        rect(x - 3, top - 4, w + 6, 6, STONE),
        snow_cap(x - 4, x + w + 4, top - 4, 5, rng, drips=False),
        line(x, top + 12, x + w, top + 12, STONE_LINE, 1),
        line(x, top + 22, x + w, top + 22, STONE_LINE, 1),
    ])


def terrace(x0, x1, gy, fy, flare, step=20):
    """The snowy stone terrace along the front, from the foot of the walls out to its
    front edge, swept where people walk, and the step down from it"""
    points = [(x0, gy), (x1, gy), (x1 + flare, fy), (x0 - flare, fy)]
    out = [poly(points, FLOOR)]
    for k in range(1, 3):
        y = gy + (fy - gy) * k / 3
        t = k / 3
        out.append(line(x0 - flare * t, y, x1 + flare * t, y, FLOOR_LINE, 1))
    n = int((x1 - x0) / 60)
    for i in range(1, n):
        top = x0 + (x1 - x0) * i / n
        bottom = (x0 - flare) + (x1 - x0 + 2 * flare) * i / n
        out.append(line(top, gy, bottom, fy, FLOOR_LINE, 1))
    # Snow drifted against the walls and along the front edge
    out.append(path(f"M{x0:.1f} {gy:.1f}L{x1:.1f} {gy:.1f}L{x1 + flare * 0.2:.1f} {gy + 8:.1f}Q{(x0 + x1) / 2:.1f} {gy + 3:.1f} {x0 - flare * 0.2:.1f} {gy + 8:.1f}Z", SNOW_SHADE))
    out.append(poly([(x0 - flare, fy), (x1 + flare, fy), (x1 + flare, fy + step), (x0 - flare, fy + step)], STEP))
    out.append(path(f"M{x0 - flare - 2:.1f} {fy + 2:.1f}Q{(x0 + x1) / 2:.1f} {fy - 7:.1f} {x1 + flare + 2:.1f} {fy + 2:.1f}Z", SNOW))
    return "".join(out)


def svg(width, height, body, view=None):
    view = view or f"0 0 {width} {height}"
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" '
            f'viewBox="{view}">\n{body}\n</svg>\n')


def tannenhof():
    """The player's house to begin with, in the main house's place: a big half-timbered
    house, its middle two storeys high under a steep roof, with a porch roof over the
    door, and a wing either side under roofs of their own. Drawn in house.svg's units,
    whose viewBox starts at 130 85 and is 1538 by 766"""
    rng = random.Random(1)
    b = []
    # The wings, either side, single storeys under their own roofs, eaves at 487
    for x1, x2 in ((205, 655), (1143, 1593)):
        b.append(gable_roof(x1, x2, 487, 352, rng))
        b.append(rect(x1 + 14, 487, x2 - x1 - 28, 194, PLASTER))
        b.append(timber_frame(x1 + 14, 487, x2 - x1 - 28, 194, rng))
        for k in range(3):
            wx = x1 + 52 + k * ((x2 - x1 - 150) / 2)
            b.append(window(wx, 545, 48, 72, shutter=SHUTTER_GREEN if x1 < 600 else SHUTTER_RED, box=True, rng=rng))
    b.append(chimney(330, 320, 420, rng))
    b.append(chimney(1450, 330, 420, rng))
    # The middle, two storeys under a steep roof, its eave at 220
    b.append(chimney(700, 92, 170, rng, 30))
    b.append(gable_roof(629, 1194, 220, 100, rng, overhang=18))
    b.append(rect(629, 220, 565, 461, PLASTER_2))
    b.append(rect(629, 220, 565, 222, PLASTER))
    b.append(timber_frame(629, 222, 565, 220, rng, every=56))
    # Upstairs windows, and a dormer's worth of light in the roof
    for wx in (665, 775, 990, 1100):
        b.append(window(wx, 262, 54, 84, shutter=SHUTTER_BLUE, box=True, rng=rng))
    b.append(window(880, 255, 64, 96, cross=True, rng=rng))
    b.append(rect(895, 140, 34, 40, FRAME))
    b.append(rect(899, 144, 26, 32, LIT))
    b.append(snow_cap(890, 934, 140, 5, rng, drips=False))
    # The porch roof over the door, its eave at 442
    b.append(poly([(610, 442), (1210, 442), (1180, 392), (640, 392)], SLATE))
    b.append(poly([(640, 392), (1180, 392), (1186, 410), (634, 410)], SNOW))
    b.append(snow_cap(610, 1210, 442, 4, rng))
    b.append(snow_cap(634, 1186, 410, 5, rng, drips=False))
    # Downstairs: stone below, windows either side of the door
    b.append(rect(629, 600, 565, 81, STONE))
    for k in range(1, 4):
        b.append(line(629, 600 + k * 20, 1194, 600 + k * 20, STONE_LINE, 1))
    for wx in (668, 760, 1010, 1102):
        b.append(window(wx, 488, 54, 82, shutter=SHUTTER_GREEN, box=True, rng=rng))
    b.append(door(860, 475, 82, 185))
    # Posts holding up the porch roof
    for px in (640, 1170):
        b.append(rect(px, 442, 12, 239, WOOD))
        b.append(rect(px - 3, 442, 18, 8, WOOD_DARK))
    # Garlands of fir along the porch roof's edge
    gx = 618
    while decorated and gx < 1200:
        b.append(path(f"M{gx:.1f} 446Q{gx + 21:.1f} 462 {gx + 42:.1f} 446", "none", f' stroke="{WREATH}" stroke-width="5"'))
        b.append(circle(gx + 21, 455, 2, BERRY))
        gx += 42
    b.append(terrace(249.357, 1508.623, 681.086, 815.426, 157.75, step=36))
    return svg(1538, 766, "".join(b), view="130 85 1538 766")


def rose_cottage():
    """Lakshmi Sadan's place, 640 by 440: a long cottage under one deep roof, its eave at
    193 all along, with dormers in it, the door to the left"""
    rng = random.Random(2)
    w, h = 640, 440
    b = [chimney(470, 32, 110, rng), gable_roof(30, 610, 193, 60, rng, overhang=8)]
    for dx in (250, 420):
        b.append(front_gable(dx + 30, 40, 150, 102, rng, wall=PLASTER_2, timber=False))
        b.append(window(dx + 14, 118, 32, 30, cross=True, rng=rng))
    b.append(rect(38, 193, 564, 147, PLASTER))
    b.append(rect(38, 193, 564, 6, PLASTER_SHADE))
    for wx in (210, 330, 450):
        b.append(window(wx, 232, 60, 64, shutter=SHUTTER_GREEN, box=True, rng=rng))
    # Roses' bare stems climbing by the door, under snow
    for k in range(4):
        b.append(path(f"M{60 + k * 6} 340Q{50 + k * 9} 280 {70 + k * 7} 220", "none", f' stroke="{WOOD_DARK}" stroke-width="2"'))
    b.append(door(95, 225, 62, 115))
    b.append(terrace(24, 616, 340, 420, 16))
    return svg(w, h, "".join(b))


def maison_noel():
    """Thulasi Mana's place, 620 by 450: a French house, its upper storey between 130 and
    485 under a mansard roof, eave at 114, and a roof over the ground floor all along, eave
    at 243"""
    rng = random.Random(3)
    w, h = 620, 450
    b = [chimney(400, 18, 70, rng, 22)]
    # The mansard: steep lower slopes with dormers, under snow
    b.append(poly([(118, 114), (497, 114), (470, 46), (145, 46)], SLATE))
    b.append(poly([(145, 46), (470, 46), (450, 30), (165, 30)], SNOW))
    b.append(snow_cap(145, 470, 46, 5, rng, drips=False))
    for dx in (190, 290, 390):
        b.append(rect(dx, 64, 36, 40, FRAME))
        b.append(rect(dx + 4, 68, 28, 34, LIT))
        b.append(path(f"M{dx - 6} 66Q{dx + 18} 46 {dx + 42} 66Z", SNOW))
    b.append(snow_cap(118, 497, 114, 4, rng))
    b.append(rect(130, 114, 355, 130, PLASTER_2))
    for wx in (160, 250, 340, 420):
        b.append(window(wx, 140, 40, 70, shutter=SHUTTER_BLUE, cross=True, rng=rng))
    # The ground floor's roof, all along, eave at 243
    b.append(poly([(8, 243), (612, 243), (585, 205), (35, 205)], SLATE))
    b.append(poly([(35, 205), (585, 205), (590, 220), (30, 220)], SNOW))
    b.append(snow_cap(8, 612, 243, 4, rng))
    b.append(rect(22, 243, 576, 107, PLASTER))
    for wx in (70, 160, 380, 470):
        b.append(window(wx, 262, 52, 62, shutter=SHUTTER_BLUE, box=True, rng=rng))
    b.append(door(258, 235, 58, 115))
    b.append(terrace(24, 596, 350, 430, 16))
    return svg(w, h, "".join(b))


def villa_stella():
    """Sai Krupa's place, 600 by 470: an Italian villa, two storeys under a low hipped
    roof, eave at 111, with a cornice and a balcony between its storeys at 241"""
    rng = random.Random(4)
    w, h = 600, 470
    b = [chimney(150, 30, 80, rng, 22), chimney(420, 34, 80, rng, 22)]
    b.append(poly([(26, 111), (594, 111), (500, 52), (120, 52)], SLATE))
    b.append(poly([(120, 52), (500, 52), (530, 74), (90, 74)], SNOW))
    b.append(snow_cap(90, 530, 74, 6, rng, drips=False))
    b.append(snow_cap(26, 594, 111, 4, rng))
    b.append(rect(46, 111, 528, 259, "#5e5466"))
    b.append(rect(46, 111, 528, 8, PLASTER_SHADE))
    # Upstairs, arched windows
    for wx in (80, 190, 360, 470):
        b.append(path(f"M{wx - 3} 214V170Q{wx + 25} 140 {wx + 53} 170V214Z", FRAME))
        b.append(path(f"M{wx} 211V171Q{wx + 25} 146 {wx + 50} 171V211Z", LIT))
        b.append(line(wx + 25, 152, wx + 25, 211, FRAME, 3))
    b.append(path(f"M247 214V160Q279 128 311 160V214Z", FRAME))
    b.append(path(f"M250 211V161Q279 134 308 161V211Z", LIT))
    # The cornice and balcony, eave at 241
    b.append(rect(40, 233, 540, 8, STONE))
    b.append(snow_cap(40, 580, 233, 4, rng))
    b.append(rect(230, 214, 100, 6, STONE))
    for k in range(9):
        b.append(rect(234 + k * 11, 220, 4, 13, STONE))
    b.append(snow_cap(230, 330, 214, 4, rng, drips=False))
    for wx in (80, 160, 380, 460):
        b.append(window(wx, 270, 54, 70, shutter=SHUTTER_GREEN, box=True, rng=rng))
    b.append(door(250, 255, 58, 115))
    b.append(terrace(24, 576, 370, 450, 16))
    return svg(w, h, "".join(b))


def huize_hulst():
    """Ganesh Kunj's place, 560 by 400: a Dutch house of dark brick, a stepped gable rising
    from its roof, eave at 134, and a little canopy over the door from 66 to 266, at 168"""
    rng = random.Random(5)
    w, h = 560, 400
    brick = "#4f3a44"
    b = [gable_roof(40, 520, 134, 50, rng, overhang=4)]
    # The stepped gable, facing the street, on the right
    steps = [(330, 134), (330, 104), (346, 104), (346, 76), (362, 76), (362, 50), (378, 50), (378, 26),
             (434, 26), (434, 50), (450, 50), (450, 76), (466, 76), (466, 104), (482, 104), (482, 134)]
    b.append(poly(steps, brick))
    for (x1, y1), (x2, y2) in zip(steps[1::2], steps[2::2]):
        b.append(rect(min(x1, x2) - 2, y1 - 4, abs(x2 - x1) + 4, 6, SNOW))
    b.append(rect(376, 22, 60, 6, SNOW))
    b.append(window(388, 58, 36, 50, cross=True, rng=rng))
    b.append(rect(44, 134, 472, 166, brick))
    for k in range(1, 8):
        b.append(line(44, 134 + k * 20, 516, 134 + k * 20, "#43303a", 1))
    for wx in (250, 340, 430):
        b.append(window(wx, 186, 50, 72, shutter=SHUTTER_RED, cross=True, box=True, rng=rng))
    b.append(window(72, 220, 40, 50, cross=True, rng=rng))
    # The canopy over the door, eave at 168
    b.append(poly([(66, 168), (266, 168), (252, 148), (80, 148)], SLATE))
    b.append(poly([(80, 148), (252, 148), (256, 156), (76, 156)], SNOW))
    b.append(snow_cap(66, 266, 168, 4, rng))
    b.append(door(140, 196, 56, 104))
    b.append(terrace(24, 536, 300, 380, 16))
    return svg(w, h, "".join(b))


def haus_edelweiss():
    """Anand Villa's place, 660 by 420: an Alpine chalet, its middle from 205 to 475 under
    a broad front gable with a wooden balcony, eave at 192, a wing to the left with its eave
    at 177, and a lower one to the right"""
    rng = random.Random(6)
    w, h = 660, 420
    b = []
    # The wings
    b.append(gable_roof(30, 230, 177, 104, rng, overhang=4))
    b.append(rect(34, 177, 196, 143, WOOD))
    b.append(gable_roof(470, 630, 200, 140, rng, overhang=4))
    b.append(rect(470, 200, 156, 120, WOOD))
    for k in range(1, 7):
        b.append(line(34, 177 + k * 20, 230, 177 + k * 20, WOOD_DARK, 1.5))
        b.append(line(470, 200 + k * 18, 626, 200 + k * 18, WOOD_DARK, 1.5))
    b.append(window(70, 220, 46, 56, shutter=SHUTTER_RED, box=True, rng=rng))
    b.append(window(150, 220, 46, 56, shutter=SHUTTER_RED, box=True, rng=rng))
    b.append(window(520, 232, 46, 52, shutter=SHUTTER_RED, box=True, rng=rng))
    # The middle: stone below, wood above, under its front gable
    b.append(rect(205, 192, 270, 128, STONE))
    for k in range(1, 6):
        b.append(line(205, 192 + k * 22, 475, 192 + k * 22, STONE_LINE, 1))
    b.append(front_gable(340, 155, 192, 44, rng, wall=WOOD, timber=False))
    for k in range(1, 6):
        b.append(line(340 - 155 * (1 - k / 6), 192 - 148 * (1 - k / 6) + 4, 340 + 155 * (1 - k / 6), 192 - 148 * (1 - k / 6) + 4, WOOD_DARK, 1))
    b.append(window(300, 100, 80, 56, cross=True, rng=rng))
    # The balcony along the gable's foot, with snow on its rail and a heart cut in each board
    b.append(rect(210, 160, 260, 6, WOOD_DARK))
    for k in range(26):
        b.append(rect(212 + k * 10, 166, 7, 26, WOOD))
    b.append(rect(208, 158, 264, 4, SNOW))
    b.append(window(230, 218, 48, 58, shutter=SHUTTER_RED, box=True, rng=rng))
    b.append(window(402, 218, 48, 58, shutter=SHUTTER_RED, box=True, rng=rng))
    b.append(door(306, 205, 58, 115))
    b.append(chimney(560, 112, 160, rng, 22))
    b.append(terrace(24, 636, 320, 400, 16))
    return svg(w, h, "".join(b))


# The hills in front of the town, under snow, drawn 2080 across from 400 left of the
# scene, as night-hills.svg is, with firs along them, and the ground below at y 600
def hills():
    rng = random.Random(7)
    out = []
    far = [(-330, 615, 360, 104), (1610, 618, 380, 110)]
    near = [(210, 610, 410, 115.5), (1070, 610, 450, 126.5)]
    middle = (660, 640, 480, 93.5)
    for cx, cy, rx, ry in far:
        out.append(f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#6a7a9c"/>')
    # Firs along the far hills' tops
    for cx, cy, rx, ry in far + near:
        for k in range(int(rx / 30)):
            t = -0.85 + 1.7 * k / max(1, int(rx / 30) - 1)
            x = cx + rx * t
            top = cy - ry * math.sqrt(max(0, 1 - t * t))
            if top > 600:
                continue
            tall = 22 + rng.random() * 26
            out.append(poly([(x - tall * 0.32, top + 6), (x + tall * 0.32, top + 6), (x, top - tall)], "#24324a"))
            out.append(poly([(x - tall * 0.16, top - tall * 0.5), (x + tall * 0.16, top - tall * 0.5), (x, top - tall)], "#9aaac8"))
    for cx, cy, rx, ry in near:
        out.append(f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#7d8db0"/>')
    cx, cy, rx, ry = middle
    out.append(f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#6f7fa2"/>')
    # The snowy ground, and a faint shine along its edge
    out.append(rect(-400, 600, 2080, 120, "#8b9aba"))
    out.append(rect(-400, 600, 2080, 6, "#a7b5d2"))
    return svg(2080, 720, "".join(out), view="-400 0 2080 720")


# The old town behind, in two layers, each 2560 by 420, its buildings standing on a base
# at the bottom: tall narrow houses with steep and stepped gables, church spires, a
# clock tower and a cathedral, all with snow on their roofs
def skyline(layer):
    rng = random.Random(8 if layer == "near" else 9)
    near = layer == "near"
    body = "#1C2A52" if near else "#2A3B6A"
    shade = "#162244" if near else "#24345f"
    snow = "#8d9cc0" if near else "#7484ad"
    window_fill = "#F2C96B" if near else "#8E86A0"
    base_y = 400 if near else 390
    out = [f'<title>Christmas {"Near" if near else "Far"} Skyline</title>',
           f'<rect data-name="Base" x="0" y="{base_y}" width="2560" height="{420 - base_y}" fill="{body}"/>']
    x = 0 if near else -10
    count = 0
    while x < 2560:
        count += 1
        roll = rng.random()
        if roll < 0.08:
            kind = "spire"
        elif roll < 0.12:
            kind = "cathedral"
        elif roll < 0.18:
            kind = "clock"
        else:
            kind = "house"
        if kind == "house":
            width = rng.randint(34, 62) if near else rng.randint(26, 46)
            height = rng.randint(80, 160) if near else rng.randint(110, 190)
        elif kind == "spire":
            width = rng.randint(40, 56)
            height = rng.randint(120, 170)
        elif kind == "clock":
            width = rng.randint(44, 56)
            height = rng.randint(150, 200)
        else:
            width = rng.randint(130, 170)
            height = rng.randint(110, 150)
        top = base_y - height
        parts = []
        if kind == "house":
            style = rng.choice(["steep", "steep", "stepped", "bell"])
            rise = width * (0.8 if style == "steep" else 0.6)
            if style == "steep":
                parts.append(f'<path data-name="Gable" d="M0 0L{width / 2:.1f} {-rise:.1f}L{width} 0Z" fill="{body}"/>')
                parts.append(f'<path data-name="Snow" d="M{width * 0.12:.1f} {-rise * 0.76:.1f}L{width / 2:.1f} {-rise - 2:.1f}L{width * 0.88:.1f} {-rise * 0.76:.1f}L{width / 2:.1f} {-rise + 5:.1f}Z" fill="{snow}"/>')
            elif style == "stepped":
                s = width / 7
                pts = [(0, 0), (0, -rise * 0.3), (s, -rise * 0.3), (s, -rise * 0.55), (2 * s, -rise * 0.55), (2 * s, -rise * 0.8),
                       (3 * s, -rise * 0.8), (3 * s, -rise), (4 * s, -rise), (4 * s, -rise * 0.8), (5 * s, -rise * 0.8),
                       (5 * s, -rise * 0.55), (6 * s, -rise * 0.55), (6 * s, -rise * 0.3), (width, -rise * 0.3), (width, 0)]
                parts.append(f'<path data-name="Gable" d="M{" L".join(f"{a:.1f} {c:.1f}" for a, c in pts)}Z" fill="{body}"/>')
                for k in range(1, len(pts) - 1, 2):
                    a, c = pts[k]
                    a2, _ = pts[k + 1]
                    parts.append(f'<rect data-name="Snow" x="{min(a, a2) - 1:.1f}" y="{c - 2.5:.1f}" width="{abs(a2 - a) + 2:.1f}" height="3" fill="{snow}"/>')
            else:
                parts.append(f'<path data-name="Gable" d="M0 0C0 {-rise * 0.5:.1f} {width * 0.3:.1f} {-rise * 0.4:.1f} {width * 0.32:.1f} {-rise:.1f}H{width * 0.68:.1f}C{width * 0.7:.1f} {-rise * 0.4:.1f} {width} {-rise * 0.5:.1f} {width} 0Z" fill="{body}"/>')
                parts.append(f'<rect data-name="Snow" x="{width * 0.3:.1f}" y="{-rise - 3:.1f}" width="{width * 0.4:.1f}" height="4" fill="{snow}"/>')
            if rng.random() < 0.4 and near:
                cx = width * rng.uniform(0.2, 0.7)
                parts.append(f'<rect data-name="Chimney" x="{cx:.1f}" y="{-rise * 0.6 - 12:.1f}" width="6" height="16" fill="{body}"/>')
                parts.append(f'<rect data-name="Snow" x="{cx - 1:.1f}" y="{-rise * 0.6 - 14:.1f}" width="8" height="3" fill="{snow}"/>')
        elif kind == "spire":
            tall = width * 2.4
            parts.append(f'<path data-name="Spire" d="M{width * 0.15:.1f} 0L{width / 2:.1f} {-tall:.1f}L{width * 0.85:.1f} 0Z" fill="{body}"/>')
            parts.append(f'<path data-name="Snow" d="M{width * 0.36:.1f} {-tall * 0.6:.1f}L{width / 2:.1f} {-tall - 1:.1f}L{width * 0.64:.1f} {-tall * 0.6:.1f}L{width / 2:.1f} {-tall * 0.68:.1f}Z" fill="{snow}"/>')
            parts.append(f'<rect data-name="Cross" x="{width / 2 - 1:.1f}" y="{-tall - 14:.1f}" width="2" height="14" fill="{body}"/>')
            parts.append(f'<rect data-name="Cross" x="{width / 2 - 5:.1f}" y="{-tall - 10:.1f}" width="10" height="2" fill="{body}"/>')
        elif kind == "clock":
            parts.append(f'<path data-name="Cap" d="M-4 0L{width / 2:.1f} {-width * 0.9:.1f}L{width + 4} 0Z" fill="{body}"/>')
            parts.append(f'<path data-name="Snow" d="M{width * 0.2:.1f} {-width * 0.55:.1f}L{width / 2:.1f} {-width * 0.92:.1f}L{width * 0.8:.1f} {-width * 0.55:.1f}Z" fill="{snow}"/>')
            parts.append(f'<circle data-name="Clock" cx="{width / 2:.1f}" cy="26" r="{width * 0.28:.1f}" fill="{window_fill if near else snow}"/>')
        else:
            # A cathedral: a long nave under a steep roof, two towers with spires
            nave_rise = 46
            parts.append(f'<path data-name="Nave Roof" d="M0 0L{width * 0.2:.1f} {-nave_rise}H{width * 0.8:.1f}L{width} 0Z" fill="{body}"/>')
            parts.append(f'<rect data-name="Snow" x="{width * 0.2:.1f}" y="{-nave_rise - 3}" width="{width * 0.6:.1f}" height="5" fill="{snow}"/>')
            for tx in (width * 0.08, width * 0.92 - 26):
                parts.append(f'<rect data-name="Tower" x="{tx:.1f}" y="-90" width="26" height="90" fill="{body}"/>')
                parts.append(f'<path data-name="Spire" d="M{tx - 2:.1f} -90L{tx + 13:.1f} -150L{tx + 28:.1f} -90Z" fill="{body}"/>')
                parts.append(f'<path data-name="Snow" d="M{tx + 6:.1f} -125L{tx + 13:.1f} -152L{tx + 20:.1f} -125Z" fill="{snow}"/>')
            parts.append(f'<circle data-name="Rose Window" cx="{width / 2:.1f}" cy="30" r="12" fill="{window_fill if near else shade}"/>')
        # Its walls, and its windows in rows
        shade_w = max(6, round(width * 0.18))
        wins = []
        if kind in ("house", "clock") or kind == "cathedral":
            ww, wh = (6, 9) if near else (4, 6)
            cols = max(1, int((width - 10) / (ww + 8)))
            gap = (width - cols * ww) / (cols + 1)
            start = 50 if kind == "clock" else 14
            rows = int((height - start - 14) / (wh + 10))
            for r in range(rows):
                for c in range(cols):
                    if rng.random() < (0.72 if near else 0.6):
                        wins.append((gap + c * (ww + gap), start + r * (wh + 10), ww, wh))
        win_d = "".join(f"M{a:.1f} {c:.1f}h{ww}v{wh}h-{ww}z" for a, c, ww, wh in wins)
        group = [f'<g data-name="Building" transform="translate({x} {top})">']
        group += [p.replace('d="M0 0', 'd="M0 0') for p in parts]
        group.append(f'<rect data-name="Body" x="0" y="0" width="{width}" height="{height}" fill="{body}"/>')
        group.append(f'<rect data-name="Shade" x="{width - shade_w}" y="0" width="{shade_w}" height="{height}" fill="{shade}"/>')
        if win_d:
            group.append(f'<path data-name="Windows" d="{win_d}" fill="{window_fill}"/>')
        group.append("</g>")
        # The roof shapes stand above the body, drawn in its own units from its top
        out.append("\n".join(group))
        x += width + (rng.randint(-4, 6) if near else rng.randint(-6, 4))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="2560" height="420" viewBox="0 0 2560 420">\n'
            + "\n".join(out) + "\n</svg>\n")


def main():
    out = Path(sys.argv[1] if len(sys.argv) > 1 else "public/sprites/christmas/street")
    out.mkdir(parents=True, exist_ok=True)
    drawings = {
        "tannenhof.svg": tannenhof(),
        "rose-cottage.svg": rose_cottage(),
        "maison-noel.svg": maison_noel(),
        "villa-stella.svg": villa_stella(),
        "huize-hulst.svg": huize_hulst(),
        "haus-edelweiss.svg": haus_edelweiss(),
        "hills.svg": hills(),
        "skyline-near.svg": skyline("near"),
        "skyline-far.svg": skyline("far"),
    }
    for name, drawing in drawings.items():
        (out / name).write_text(drawing)
    # And the houses again, bare
    global decorated
    decorated = False
    bare = {
        "tannenhof.svg": tannenhof(),
        "rose-cottage.svg": rose_cottage(),
        "maison-noel.svg": maison_noel(),
        "villa-stella.svg": villa_stella(),
        "huize-hulst.svg": huize_hulst(),
        "haus-edelweiss.svg": haus_edelweiss(),
    }
    (out / "bare").mkdir(exist_ok=True)
    for name, drawing in bare.items():
        (out / "bare" / name).write_text(drawing)
    print(f"Wrote {len(drawings)} drawings to {out}, and {len(bare)} bare houses to {out / 'bare'}")


if __name__ == "__main__":
    main()
