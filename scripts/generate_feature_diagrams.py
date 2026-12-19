"""Generate the feature guide's local, explanatory SVG diagrams.

Run from the repository root: python scripts/generate_feature_diagrams.py
The illustrations are deliberately schematic and make no claim about a model's equipment.
"""

from html import escape
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "assets" / "diagrams"
OUTPUT.mkdir(parents=True, exist_ok=True)


def tag(name, attrs="", body=""):
    return f"<{name} {attrs}>{body}</{name}>"


def path(d, cls="line", extra=""):
    return f'<path class="{cls}" d="{d}" {extra}/>'


def rect(x, y, w, h, cls="line", rx=8):
    return f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}"/>'


def circle(x, y, r, cls="line"):
    return f'<circle class="{cls}" cx="{x}" cy="{y}" r="{r}"/>'


def label(x, y, value, cls="label"):
    return f'<text class="{cls}" x="{x}" y="{y}">{escape(value)}</text>'


def arrow(d, cls="accent"):
    return path(d, cls, 'marker-end="url(#arrow)"')


def rays(x, y, color="accent"):
    return "".join(path(f"M{x + dx} {y + 17} q-7 -9 0 -18", color) for dx in (-20, 0, 20))


def wifi(x, y, cls="accent"):
    return "".join(path(f"M{x-s} {y} Q{x} {y-s} {x+s} {y}", cls) for s in (12, 23, 34)) + circle(x, y + 5, 2, "fill-accent")


def car_side():
    return (
        path("M86 157 H421 L407 120 L355 112 L324 79 H180 L141 119 H105 Q88 121 86 141 Z", "line")
        + path("M155 118 L186 84 H321 L347 113 Z", "muted")
        + path("M249 85 V115 M355 118 V153", "muted")
        + circle(157, 158, 20, "wheel") + circle(357, 158, 20, "wheel")
        + path("M83 159 H430", "ground")
    )


def car_top():
    return (
        rect(215, 54, 90, 132, "line", 21)
        + path("M222 84 Q260 70 298 84 M222 150 Q260 164 298 150", "muted")
        + rect(226, 91, 68, 52, "muted", 9)
        + path("M208 87 H215 M305 87 H312 M208 151 H215 M305 151 H312", "line")
    )


def seat():
    return (
        path("M181 67 Q178 54 195 53 H232 Q249 54 251 72 L261 139 Q264 151 253 157 H179 Q167 153 171 140 Z", "line")
        + path("M172 139 H291 Q304 139 302 153 L293 171 H179 Q165 166 167 154 Z", "line")
        + path("M184 83 Q217 90 249 84 M179 127 Q218 134 259 127 M188 172 V186 M284 172 V186", "muted")
    )


def dash():
    return (
        path("M84 154 Q100 95 150 91 H369 Q418 95 436 154 L424 174 H96 Z", "line")
        + rect(208, 102, 108, 53, "muted", 6)
        + circle(153, 137, 32, "line")
        + path("M153 106 V168 M122 138 H184 M108 174 H412", "muted")
    )


def mirror():
    return (
        path("M135 104 Q136 75 173 72 H342 Q385 75 384 111 L361 157 Q353 174 331 174 H186 Q161 174 154 153 Z", "line")
        + path("M159 104 Q161 92 180 91 H338 Q356 91 360 107 L341 148 H184 Z", "muted")
        + path("M256 173 V188 M212 190 H301", "line")
    )


def phone():
    return rect(182, 56, 95, 132, "line", 13) + rect(193, 70, 73, 95, "muted", 4) + circle(230, 176, 3, "fill-accent")


def window():
    return (
        path("M143 68 H371 L390 178 H124 Z", "line")
        + path("M156 82 H358 L372 163 H140 Z", "muted")
        + path("M260 69 V177", "muted")
    )


def wheel():
    return circle(260, 120, 72, "line") + circle(260, 120, 28, "line") + path("M236 108 L203 80 M284 108 L317 80 M260 146 V191", "muted")


def road():
    return (
        path("M112 44 V197 M408 44 V197", "muted")
        + path("M175 44 V197 M345 44 V197", "dash")
        + car_top()
    )


def rear():
    return (
        rect(152, 76, 216, 107, "line", 25)
        + rect(170, 91, 180, 65, "muted", 8)
        + path("M151 122 H132 M368 122 H387 M184 172 H210 M310 172 H336", "muted")
        + circle(182, 173, 7, "gold-fill") + circle(338, 173, 7, "gold-fill")
    )


BASES = {
    "car": car_side, "top": car_top, "seat": seat, "dash": dash,
    "mirror": mirror, "phone": phone, "window": window,
    "wheel": wheel, "road": road, "rear": rear,
}


def visual(icon):
    # Each overlay calls out the part that moves, lights up, senses or connects.
    overlays = {
        "sun": ("car", "FRONT GLASS SLIDES OPEN", path("M180 81 H255 L237 81", "accent") + arrow("M245 63 H178") + rays(288, 58, "gold")),
        "sun-dim": ("car", "OPAQUE SHADE COVERS GLASS", rect(185, 91, 133, 10, "accent-fill", 2) + arrow("M194 58 H314")),
        "fan": ("seat", "AIR MOVES THROUGH THE SEAT", rays(213, 112) + rays(235, 112) + arrow("M332 155 V92")),
        "flame": ("seat", "THE CUSHION WARMS UP", rays(210, 118, "gold") + rays(247, 151, "gold")),
        "scan-eye": ("top", "CAMERAS STITCH A TOP VIEW", circle(260, 48, 5, "gold-fill") + circle(260, 192, 5, "gold-fill") + circle(207, 120, 5, "gold-fill") + circle(313, 120, 5, "gold-fill") + path("M260 46 Q115 50 151 122 M313 120 Q408 170 260 194", "dash")),
        "power": ("car", "START AND PRE-COOL REMOTELY", rect(43, 75, 38, 72, "accent", 7) + circle(62, 86, 3, "fill-accent") + wifi(62, 57) + rays(295, 106)),
        "thermometer": ("dash", "TWO FRONT TEMPERATURES", label(211, 138, "68°", "big") + label(267, 138, "72°", "big") + path("M260 105 V151", "accent")),
        "smartphone": ("dash", "PHONE APPS ON THE DISPLAY", rect(340, 74, 47, 82, "accent", 7) + wifi(365, 59) + arrow("M344 118 H321")),
        "gauge": ("road", "THE GAP SETS YOUR SPEED", rect(226, 19, 69, 31, "gold", 10) + path("M239 47 V53 M282 47 V53", "gold") + arrow("M260 57 V84")),
        "route": ("road", "STEERING SUPPORT IN LANE", path("M166 43 V197 M354 43 V197", "accent") + arrow("M185 119 H210") + arrow("M335 119 H310")),
        "triangle-alert": ("mirror", "MIRROR LIGHT WARNS OF A CAR", path("M316 100 L329 124 H303 Z", "gold-fill") + label(315, 118, "!", "alert") + car_top_small(47, 94) + arrow("M129 120 H162", "gold")),
        "sofa": ("seat", "CHOOSE THE SEAT MATERIAL", rect(317, 83, 70, 75, "accent", 5) + "".join(circle(328 + 15 * i, 97 + 15 * j, 1.5, "fill-accent") for i in range(4) for j in range(4))),
        "armchair": ("seat", "ELECTRIC CONTROLS MOVE SEATS", arrow("M326 86 V153") + arrow("M328 178 H394") + rect(337, 76, 34, 13, "accent", 5)),
        "bookmark-check": ("seat", "RECALL A SAVED POSITION", rect(331, 84, 60, 67, "accent", 8) + label(347, 111, "1", "big") + label(367, 139, "2", "big")),
        "accessibility": ("seat", "SUPPORT THE LOWER BACK", rect(176, 111, 75, 25, "gold-fill", 10) + arrow("M331 123 H265", "gold")),
        "heater": ("seat", "WARMTH FOR REAR PASSENGERS", rays(205, 117, "gold") + rays(244, 117, "gold") + path("M324 81 V174", "dash") + label(341, 131, "REAR", "small")),
        "circle-gauge": ("wheel", "THE WHEEL RIM WARMS UP", path("M212 69 Q260 39 307 69 M205 166 Q260 204 315 166", "gold") + rays(376, 116, "gold")),
        "bed-single": ("seat", "REAR SEATBACK RECLINES", path("M182 65 L143 137", "dash") + arrow("M128 88 Q108 112 133 142")),
        "volume-x": ("window", "GLASS REDUCES OUTSIDE NOISE", path("M90 99 Q110 86 125 98 M82 121 Q109 107 124 121 M76 145 Q104 130 124 144", "gold") + path("M136 84 V165", "accent")),
        "lightbulb": ("dash", "SOFT LIGHT ACROSS THE CABIN", path("M103 168 Q260 142 418 168", "gold") + circle(360, 124, 9, "gold-fill") + rays(363, 84, "gold")),
        "scan": ("window", "SPEED PROJECTED AHEAD", rect(210, 93, 103, 46, "accent", 5) + label(235, 125, "65", "big") + arrow("M260 178 V147")),
        "eye": ("dash", "SIDE CAMERA FEED ON SCREEN", rect(222, 108, 89, 43, "accent", 5) + car_top_small(239, 113) + arrow("M397 81 L322 115") + circle(402, 78, 5, "gold-fill")),
        "monitor": ("dash", "A LARGE CENTRAL TOUCHSCREEN", rect(201, 96, 122, 64, "accent", 5) + path("M219 137 L243 115 L265 132 L298 107", "gold")),
        "layout-dashboard": ("dash", "GAUGES BECOME A SCREEN", rect(106, 105, 92, 52, "accent", 7) + circle(135, 132, 13, "gold") + circle(169, 132, 13, "gold")),
        "speaker": ("dash", "MORE SPEAKERS, BETTER TUNING", circle(350, 125, 32, "accent") + circle(350, 125, 17, "gold") + path("M397 100 Q432 124 397 150", "accent")),
        "battery-charging": ("phone", "PHONE CHARGES ON THE PAD", rect(166, 178, 130, 13, "gold", 5) + path("M315 98 L297 126 H313 L301 154", "accent")),
        "key-round": ("phone", "YOUR PHONE CAN UNLOCK THE CAR", car_top_small(341, 96) + wifi(315, 106) + arrow("M285 122 H336")),
        "rectangle-ellipsis": ("mirror", "CAMERA VIEW IN THE MIRROR", path("M198 141 L229 111 L258 130 L302 99 L345 133", "accent") + circle(229, 111, 5, "gold-fill")),
        "refresh-cw": ("phone", "SOFTWARE ARRIVES WIRELESSLY", path("M334 67 Q354 39 387 68 Q411 69 414 91 H325 Q312 78 334 67 Z", "accent") + arrow("M370 97 V146") + wifi(359, 173)),
        "car-front": ("rear", "LIFTGATE OPENS HANDS-FREE", path("M155 76 L184 31 H337 L366 76", "gold") + arrow("M261 86 V42") + path("M261 199 V184", "accent")),
        "parking-square": ("top", "CAR MOVES INTO THE SPACE", rect(359, 54, 103, 133, "gold", 4) + arrow("M312 120 H350") + rect(20, 84, 48, 72, "accent", 7)),
        "radar": ("rear", "SENSORS WATCH BOTH ENDS", path("M135 91 Q94 124 135 157 M122 79 Q66 124 122 170 M386 91 Q427 124 386 157 M399 79 Q455 124 399 170", "accent")),
        "cloud-rain": ("window", "WIPERS RESPOND TO RAIN", path("M174 143 Q255 119 341 141", "accent") + "".join(path(f"M{x} 39 l-6 16", "gold") for x in (194, 241, 288, 335))),
        "fold-horizontal": ("mirror", "MIRRORS FOLD INWARD", path("M139 101 L83 79 L66 128 L139 137", "gold") + arrow("M89 154 L140 128")),
        "sun-moon": ("mirror", "MIRROR DIMS HEADLIGHT GLARE", circle(91, 104, 20, "gold-fill") + path("M120 97 H153 M120 111 H153 M120 125 H153", "dash") + rect(171, 93, 183, 57, "accent-fill", 9)),
        "usb": ("rear", "CHARGING PORTS IN BACK", rect(226, 124, 71, 40, "accent", 5) + rect(234, 135, 22, 13, "gold", 2) + rect(268, 135, 22, 13, "gold", 2)),
        "air-vent": ("rear", "A/C AIR REACHES THE BACK", rect(219, 105, 83, 49, "accent", 7) + path("M228 117 H293 M228 129 H293 M228 141 H293", "accent") + arrow("M261 92 V62")),
        "octagon-alert": ("rear", "BRAKES MAY STOP A REVERSE", rect(399, 81, 18, 95, "gold", 3) + arrow("M387 124 H376", "gold") + label(435, 132, "STOP", "small")),
        "scan-line": ("top", "WATCH CROSSING REAR TRAFFIC", car_top_small(382, 154) + arrow("M341 167 H377", "gold") + path("M302 181 Q339 197 370 182", "accent")),
    }
    return overlays[icon]


def car_top_small(x, y):
    return rect(x, y, 35, 52, "gold", 9) + path(f"M{x+4} {y+16} H{x+31} M{x+4} {y+37} H{x+31}", "gold")


ICONS = [
    "sun", "sun-dim", "fan", "flame", "scan-eye", "power", "thermometer", "smartphone", "gauge", "route", "triangle-alert",
    "sofa", "armchair", "bookmark-check", "accessibility", "heater", "circle-gauge", "bed-single", "volume-x", "lightbulb",
    "scan", "eye", "monitor", "layout-dashboard", "speaker", "battery-charging", "key-round", "rectangle-ellipsis", "refresh-cw",
    "car-front", "parking-square", "radar", "cloud-rain", "fold-horizontal", "sun-moon", "usb", "air-vent", "octagon-alert", "scan-line",
]


def render(icon):
    kind, caption, overlay = visual(icon)
    scene = BASES[kind]()
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 260" role="img" aria-label="{escape(caption)}">
<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#0a2631"/><stop offset="1" stop-color="#16444b"/></linearGradient><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#8de2ce"/></marker></defs>
<style>.line{{fill:none;stroke:#d5e9e5;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}}.muted{{fill:none;stroke:#659195;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}}.accent{{fill:none;stroke:#8de2ce;stroke-width:3.6;stroke-linecap:round;stroke-linejoin:round}}.gold{{fill:none;stroke:#e8bd76;stroke-width:3.6;stroke-linecap:round;stroke-linejoin:round}}.dash{{fill:none;stroke:#547b81;stroke-width:2;stroke-dasharray:8 8}}.wheel{{fill:#0a2631;stroke:#d5e9e5;stroke-width:3}}.ground{{fill:none;stroke:#456b73;stroke-width:2}}.fill-accent{{fill:#8de2ce;stroke:none}}.gold-fill{{fill:#e8bd76;stroke:none}}.accent-fill{{fill:#8de2ce55;stroke:#8de2ce;stroke-width:2}}.label{{fill:#b9d7d3;font:700 15px Arial,sans-serif;letter-spacing:1.4px}}.small{{fill:#e8bd76;font:700 14px Arial,sans-serif;letter-spacing:1px}}.big{{fill:#d5e9e5;font:700 25px Arial,sans-serif}}.alert{{fill:#0a2631;font:700 16px Arial,sans-serif}}</style>
<rect width="520" height="260" fill="url(#bg)"/><circle cx="425" cy="55" r="160" fill="#8de2ce" opacity=".04"/><circle cx="85" cy="190" r="130" fill="#e8bd76" opacity=".04"/>
{scene}{overlay}
<path d="M28 209 H492" stroke="#8de2ce" opacity=".28"/>
{label(28, 238, caption)}
</svg>'''


for icon_name in ICONS:
    (OUTPUT / f"{icon_name}.svg").write_text(render(icon_name), encoding="utf-8")

print(f"Generated {len(ICONS)} feature diagrams in {OUTPUT}")
