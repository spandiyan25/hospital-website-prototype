#!/usr/bin/env python3
"""
generate-placeholder-assets.py
------------------------------------------------------------------------------
Generates every image asset used by the prototype as a self-contained SVG in
the brand palette.

WHY SVG PLACEHOLDERS RATHER THAN PHOTOGRAPHS
  1. No broken URLs. Hot-linked stock photography breaks without warning;
     these files are local and version-controlled.
  2. No licensing or copyright exposure. Nothing is copied from a reference
     hospital site or a stock library.
  3. Honest. A placeholder that looks like a placeholder cannot be mistaken
     for a photograph of this hospital's actual theatre or a real doctor.
  4. Swappable. Every file has a fixed path and aspect ratio. Dropping a real
     JPG at the same path (and updating the extension in js/mock-data.js or
     js/config.js) is the whole replacement process.

REPLACING THESE WITH REAL PHOTOGRAPHY AFTER CLIENT APPROVAL
  Keep the same directory layout and aspect ratios:
     assets/images/hero/*        1920 x 1080   (16:9)
     assets/images/facility/*    1200 x  800   (3:2)
     assets/images/doctors/*      480 x  560   (6:7)
     assets/images/article/*      800 x  500   (8:5)
     assets/images/brand/*        variable
  Then search the project for ".svg" in js/mock-data.js and js/config.js and
  change the extensions. No CSS or HTML changes are required.

USAGE
  python3 tools/generate-placeholder-assets.py
"""

import os
import hashlib

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
IMG = os.path.join(ROOT, 'assets', 'images')

NAVY = '#0B2341'
NAVY_D = '#061626'
NAVY_L = '#1F4876'
TEAL = '#0E7C86'
TEAL_L = '#119AA4'
GOLD = '#C8A560'
PAPER = '#F4F8FA'


def write(path, body):
    full = os.path.join(IMG, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, 'w', encoding='utf-8') as f:
        f.write(body)
    return path


def seed(name, lo, hi):
    """Deterministic pseudo-random int from a name, so each asset differs
    but regenerating gives identical output."""
    h = int(hashlib.md5(name.encode()).hexdigest()[:8], 16)
    return lo + (h % max(1, (hi - lo + 1)))


def svg_open(w, h, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
            f'width="{w}" height="{h}" role="img" aria-label="{title}">'
            f'<title>{title}</title>')


# ---------------------------------------------------------------------------
# HERO — 1920x1080 editorial abstractions, one per slide, all distinct
# ---------------------------------------------------------------------------
def hero(name, title, variant):
    w, h = 1920, 1080
    s = [svg_open(w, h, title)]
    s.append(f'''<defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="{NAVY_D}"/>
        <stop offset=".55" stop-color="{NAVY}"/>
        <stop offset="1" stop-color="{NAVY_L}"/>
      </linearGradient>
      <radialGradient id="glow" cx=".72" cy=".3" r=".62">
        <stop offset="0" stop-color="{TEAL_L}" stop-opacity=".45"/>
        <stop offset="1" stop-color="{TEAL_L}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="{GOLD}" stop-opacity=".9"/>
        <stop offset="1" stop-color="{GOLD}" stop-opacity="0"/>
      </linearGradient>
    </defs>''')
    s.append(f'<rect width="{w}" height="{h}" fill="url(#bg)"/>')
    s.append(f'<rect width="{w}" height="{h}" fill="url(#glow)"/>')

    if variant == 0:
        # Architectural: receding facade bands + atrium light
        for i in range(9):
            x = 980 + i * 104
            op = 0.05 + i * 0.018
            s.append(f'<rect x="{x}" y="{120 + i * 22}" width="78" height="{860 - i * 44}" '
                     f'fill="#fff" opacity="{op:.3f}" rx="3"/>')
        s.append(f'<path d="M980 1080 L1920 240 L1920 1080 Z" fill="{TEAL}" opacity=".12"/>')
        for i in range(5):
            s.append(f'<circle cx="{1180 + i * 150}" cy="{250 + (i % 2) * 90}" r="{4 + i}" '
                     f'fill="{GOLD}" opacity=".5"/>')
    elif variant == 1:
        # Clinical rhythm: ECG trace across a soft grid
        s.append('<g opacity=".08" stroke="#fff" stroke-width="1">')
        for gx in range(0, w, 64):
            s.append(f'<line x1="{gx}" y1="0" x2="{gx}" y2="{h}"/>')
        for gy in range(0, h, 64):
            s.append(f'<line x1="0" y1="{gy}" x2="{w}" y2="{gy}"/>')
        s.append('</g>')
        base = 640
        d = [f'M940 {base}']
        x = 940
        while x < w:
            d.append(f'L{x + 60} {base}')
            d.append(f'L{x + 76} {base - 26} L{x + 92} {base + 40} '
                     f'L{x + 108} {base - 150} L{x + 126} {base + 70} L{x + 142} {base}')
            x += 236
        s.append(f'<path d="{" ".join(d)}" fill="none" stroke="{TEAL_L}" '
                 f'stroke-width="5" stroke-linejoin="round" opacity=".85"/>')
        s.append(f'<circle cx="1480" cy="{base - 150}" r="13" fill="{GOLD}"/>')
        s.append(f'<rect x="940" y="{base + 170}" width="640" height="3" fill="url(#gold)"/>')
    else:
        # Care: concentric shelter arcs around a cross
        cx, cy = 1420, 540
        for i in range(6):
            r = 120 + i * 92
            s.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="#fff" '
                     f'stroke-width="{2 if i % 2 else 1}" opacity="{0.16 - i * 0.022:.3f}"/>')
        s.append(f'<path d="M{cx - 34} {cy - 96} h68 v62 h62 v68 h-62 v62 h-68 v-62 h-62 v-68 h62 z" '
                 f'fill="{TEAL_L}" opacity=".9"/>')
        s.append(f'<path d="M{cx} {cy - 250} a250 250 0 0 1 250 250" fill="none" '
                 f'stroke="{GOLD}" stroke-width="4" opacity=".7" stroke-linecap="round"/>')

    # Shared: left reading veil so headline text always has contrast
    s.append(f'<rect width="980" height="{h}" fill="{NAVY_D}" opacity=".28"/>')
    s.append(f'<text x="64" y="{h - 48}" font-family="Inter,system-ui,sans-serif" '
             f'font-size="26" fill="#fff" opacity=".34" letter-spacing="2.4">'
             f'DEMONSTRATION IMAGE · REPLACE WITH HOSPITAL PHOTOGRAPHY</text>')
    s.append('</svg>')
    return write(f'hero/{name}.svg', ''.join(s))


# ---------------------------------------------------------------------------
# FACILITY — 1200x800, a visually distinct abstraction per facility
# ---------------------------------------------------------------------------
def facility(name, title):
    w, h = 1200, 800
    tilt = seed(name, -8, 8)
    hue = seed(name + 'h', 0, 2)
    accent = [TEAL, TEAL_L, NAVY_L][hue]
    s = [svg_open(w, h, title)]
    s.append(f'''<defs>
      <linearGradient id="f" x1="0" y1="0" x2=".9" y2="1">
        <stop offset="0" stop-color="{PAPER}"/>
        <stop offset="1" stop-color="#DCE7EE"/>
      </linearGradient>
      <linearGradient id="a" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="{accent}" stop-opacity=".9"/>
        <stop offset="1" stop-color="{NAVY}" stop-opacity=".9"/>
      </linearGradient>
    </defs>''')
    s.append(f'<rect width="{w}" height="{h}" fill="url(#f)"/>')

    # Floor plane
    s.append(f'<path d="M0 {560 + tilt} L{w} {520 - tilt} L{w} {h} L0 {h} Z" '
             f'fill="{NAVY}" opacity=".07"/>')

    kind = seed(name + 'k', 0, 5)
    if kind == 0:   # bays / beds
        for i in range(4):
            x = 110 + i * 255
            s.append(f'<rect x="{x}" y="330" width="190" height="24" rx="6" fill="url(#a)" opacity=".85"/>')
            s.append(f'<rect x="{x + 14}" y="354" width="162" height="120" rx="8" fill="#fff" opacity=".9"/>')
            s.append(f'<rect x="{x + 70}" y="200" width="50" height="124" rx="5" fill="{NAVY}" opacity=".16"/>')
            s.append(f'<circle cx="{x + 95}" cy="178" r="16" fill="{accent}" opacity=".7"/>')
    elif kind == 1:  # dome lights over a table
        s.append(f'<rect x="420" y="400" width="360" height="30" rx="10" fill="url(#a)"/>')
        s.append(f'<rect x="560" y="430" width="80" height="150" fill="{NAVY}" opacity=".2"/>')
        for i, r in enumerate((86, 64)):
            cx = 480 + i * 240
            s.append(f'<circle cx="{cx}" cy="210" r="{r}" fill="#fff" opacity=".92"/>')
            s.append(f'<circle cx="{cx}" cy="210" r="{r - 18}" fill="{GOLD}" opacity=".32"/>')
            s.append(f'<line x1="{cx}" y1="0" x2="{cx}" y2="{210 - r}" stroke="{NAVY}" '
                     f'stroke-width="7" opacity=".2"/>')
    elif kind == 2:  # monitors / waveform wall
        for i in range(3):
            x = 150 + i * 320
            s.append(f'<rect x="{x}" y="200" width="260" height="170" rx="10" fill="{NAVY}" opacity=".9"/>')
            s.append(f'<rect x="{x + 12}" y="212" width="236" height="146" rx="6" fill="{NAVY_D}"/>')
            yb = 300
            s.append(f'<path d="M{x + 24} {yb} l34 0 l10 -34 l12 54 l14 -74 l14 60 l12 -6 l70 0" '
                     f'fill="none" stroke="{TEAL_L}" stroke-width="3.5"/>')
            s.append(f'<rect x="{x + 24}" y="{yb + 24}" width="{60 + i * 24}" height="7" rx="3" '
                     f'fill="{GOLD}" opacity=".8"/>')
        s.append(f'<rect x="150" y="430" width="900" height="16" rx="8" fill="url(#a)" opacity=".7"/>')
    elif kind == 3:  # lab benches and flasks
        s.append(f'<rect x="120" y="430" width="960" height="26" rx="8" fill="url(#a)"/>')
        for i in range(6):
            x = 170 + i * 155
            hh = 60 + seed(name + str(i), 0, 70)
            s.append(f'<rect x="{x}" y="{430 - hh}" width="54" height="{hh}" rx="8" fill="#fff" opacity=".92"/>')
            s.append(f'<rect x="{x}" y="{430 - hh * 0.45:.0f}" width="54" height="{hh * 0.45:.0f}" rx="8" '
                     f'fill="{accent}" opacity=".55"/>')
            s.append(f'<rect x="{x + 16}" y="{430 - hh - 16}" width="22" height="18" rx="4" '
                     f'fill="{NAVY}" opacity=".3"/>')
    elif kind == 4:  # reception desk + seating
        s.append(f'<path d="M260 440 q340 -70 680 0 l0 90 q-340 -70 -680 0 z" fill="url(#a)"/>')
        for i in range(5):
            s.append(f'<rect x="{200 + i * 185}" y="600" width="120" height="20" rx="8" '
                     f'fill="{NAVY}" opacity=".18"/>')
            s.append(f'<rect x="{200 + i * 185}" y="540" width="120" height="62" rx="12" '
                     f'fill="#fff" opacity=".82"/>')
        s.append(f'<circle cx="600" cy="230" r="54" fill="{GOLD}" opacity=".3"/>')
        s.append(f'<rect x="520" y="300" width="160" height="10" rx="5" fill="{NAVY}" opacity=".2"/>')
    else:            # scanner gantry
        s.append(f'<circle cx="600" cy="360" r="190" fill="none" stroke="url(#a)" stroke-width="56"/>')
        s.append(f'<circle cx="600" cy="360" r="120" fill="{PAPER}"/>')
        s.append(f'<rect x="300" y="470" width="600" height="26" rx="12" fill="{NAVY}" opacity=".35"/>')
        s.append(f'<rect x="420" y="446" width="360" height="26" rx="12" fill="#fff" opacity=".92"/>')
        s.append(f'<circle cx="600" cy="360" r="208" fill="none" stroke="{GOLD}" '
                 f'stroke-width="3" opacity=".6"/>')

    s.append(f'<rect x="0" y="{h - 64}" width="{w}" height="64" fill="{NAVY}" opacity=".9"/>')
    s.append(f'<text x="32" y="{h - 24}" font-family="Inter,system-ui,sans-serif" font-size="20" '
             f'fill="#fff" opacity=".9">{title}</text>')
    s.append(f'<text x="{w - 32}" y="{h - 24}" text-anchor="end" '
             f'font-family="Inter,system-ui,sans-serif" font-size="15" fill="{GOLD}" '
             f'opacity=".85" letter-spacing="1.6">DEMONSTRATION IMAGE</text>')
    s.append('</svg>')
    return write(f'facility/{name}.svg', ''.join(s))


# ---------------------------------------------------------------------------
# DOCTOR PORTRAIT — 480x560 monogram placeholder
# ---------------------------------------------------------------------------
def portrait(slug, full_name):
    w, h = 480, 560
    parts = [p for p in full_name.replace('Dr.', '').replace('Mr.', '')
             .replace('Mrs.', '').strip().split() if p]
    initials = ''.join(p[0] for p in parts[:2]).upper() or 'AA'
    tint = seed(slug, 0, 2)
    top = [NAVY, TEAL, NAVY_L][tint]
    bot = [NAVY_L, NAVY, TEAL][tint]
    s = [svg_open(w, h, f'{full_name} — demonstration portrait placeholder')]
    s.append(f'''<defs>
      <linearGradient id="p" x1="0" y1="0" x2=".6" y2="1">
        <stop offset="0" stop-color="{top}"/>
        <stop offset="1" stop-color="{bot}"/>
      </linearGradient>
    </defs>''')
    s.append(f'<rect width="{w}" height="{h}" fill="url(#p)"/>')
    # Soft arcs
    for i in range(4):
        s.append(f'<circle cx="{w - 40}" cy="{-30 + i * 40}" r="{150 + i * 46}" fill="none" '
                 f'stroke="#fff" stroke-width="1.5" opacity="{0.13 - i * 0.027:.3f}"/>')
    # Abstract figure: shoulders + head, deliberately not a face
    s.append(f'<path d="M{w / 2 - 136} {h} q{136} -170 {272} 0 z" fill="#fff" opacity=".16"/>')
    s.append(f'<circle cx="{w / 2}" cy="{h / 2 - 54}" r="86" fill="#fff" opacity=".2"/>')
    s.append(f'<circle cx="{w / 2}" cy="{h / 2 - 54}" r="86" fill="none" stroke="#fff" '
             f'stroke-width="2" opacity=".32"/>')
    s.append(f'<text x="{w / 2}" y="{h / 2 - 34}" text-anchor="middle" '
             f'font-family="Plus Jakarta Sans,Inter,system-ui,sans-serif" font-size="62" '
             f'font-weight="800" fill="#fff" opacity=".95" letter-spacing="1">{initials}</text>')
    s.append(f'<rect x="0" y="{h - 42}" width="{w}" height="42" fill="{NAVY_D}" opacity=".66"/>')
    s.append(f'<text x="{w / 2}" y="{h - 16}" text-anchor="middle" '
             f'font-family="Inter,system-ui,sans-serif" font-size="12" fill="{GOLD}" '
             f'letter-spacing="1.8">DEMONSTRATION PORTRAIT</text>')
    s.append('</svg>')
    return write(f'doctors/{slug}.svg', ''.join(s))


# ---------------------------------------------------------------------------
# ARTICLE — 800x500
# ---------------------------------------------------------------------------
def article(name, title):
    w, h = 800, 500
    k = seed(name, 0, 3)
    s = [svg_open(w, h, title)]
    s.append(f'''<defs><linearGradient id="ag" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{PAPER}"/><stop offset="1" stop-color="#D7E4EC"/>
    </linearGradient></defs>''')
    s.append(f'<rect width="{w}" height="{h}" fill="url(#ag)"/>')
    if k == 0:
        s.append(f'<path d="M60 320 l90 0 l26 -72 l30 132 l34 -186 l32 150 l24 -24 l404 0" '
                 f'fill="none" stroke="{TEAL}" stroke-width="7" stroke-linejoin="round"/>')
    elif k == 1:
        for i in range(7):
            bh = 40 + seed(name + str(i), 0, 190)
            s.append(f'<rect x="{80 + i * 92}" y="{400 - bh}" width="56" height="{bh}" rx="8" '
                     f'fill="{TEAL if i % 2 else NAVY}" opacity=".55"/>')
    elif k == 2:
        s.append(f'<circle cx="400" cy="250" r="140" fill="none" stroke="{NAVY}" '
                 f'stroke-width="24" opacity=".2"/>')
        s.append(f'<path d="M400 110 a140 140 0 0 1 121 210" fill="none" stroke="{TEAL}" '
                 f'stroke-width="24" stroke-linecap="round"/>')
        s.append(f'<circle cx="400" cy="250" r="44" fill="{GOLD}" opacity=".45"/>')
    else:
        for i in range(5):
            s.append(f'<rect x="{70 + i * 34}" y="{120 + i * 16}" width="{560 - i * 48}" height="14" '
                     f'rx="7" fill="{NAVY}" opacity="{0.3 - i * 0.045:.3f}"/>')
        s.append(f'<rect x="70" y="330" width="240" height="14" rx="7" fill="{TEAL}" opacity=".6"/>')
    s.append(f'<rect x="0" y="{h - 44}" width="{w}" height="44" fill="{NAVY}" opacity=".88"/>')
    s.append(f'<text x="24" y="{h - 16}" font-family="Inter,system-ui,sans-serif" font-size="14" '
             f'fill="{GOLD}" letter-spacing="1.6">DEMONSTRATION IMAGE</text>')
    s.append('</svg>')
    return write(f'article/{name}.svg', ''.join(s))


# ---------------------------------------------------------------------------
# MAP + OG card
# ---------------------------------------------------------------------------
def map_card():
    w, h = 1200, 820
    s = [svg_open(w, h, 'Schematic location map placeholder')]
    s.append(f'<rect width="{w}" height="{h}" fill="#E8EFF4"/>')
    s.append(f'<g stroke="#CBD8E2" stroke-width="10">')
    for i in range(6):
        s.append(f'<line x1="0" y1="{90 + i * 140}" x2="{w}" y2="{130 + i * 140}"/>')
    for i in range(7):
        s.append(f'<line x1="{80 + i * 170}" y1="0" x2="{120 + i * 170}" y2="{h}"/>')
    s.append('</g>')
    s.append(f'<path d="M0 480 L{w} 420" stroke="{GOLD}" stroke-width="22" opacity=".75"/>')
    s.append(f'<path d="M0 480 L{w} 420" stroke="#fff" stroke-width="3" '
             f'stroke-dasharray="26 22" opacity=".9"/>')
    s.append(f'<text x="30" y="458" font-family="Inter,system-ui,sans-serif" font-size="20" '
             f'fill="{NAVY}" opacity=".7">NH-544 · Erode – Salem</text>')
    s.append(f'<rect x="470" y="300" width="270" height="180" rx="12" fill="{NAVY}" opacity=".92"/>')
    s.append(f'<path d="M585 350 h40 v38 h38 v40 h-38 v38 h-40 v-38 h-38 v-40 h38 z" fill="#fff"/>')
    s.append(f'<circle cx="605" cy="250" r="22" fill="{TEAL_L}"/>')
    s.append(f'<path d="M605 206 a44 44 0 0 1 0 88" fill="none" stroke="{TEAL_L}" stroke-width="6"/>')
    s.append(f'<text x="605" y="520" text-anchor="middle" font-family="Inter,system-ui,sans-serif" '
             f'font-size="24" font-weight="700" fill="{NAVY}">Aarogya Multispeciality Hospital</text>')
    s.append(f'<text x="605" y="552" text-anchor="middle" font-family="Inter,system-ui,sans-serif" '
             f'font-size="18" fill="{NAVY}" opacity=".65">Kumarapalayam, Tamil Nadu 638183</text>')
    s.append(f'<rect x="0" y="{h - 52}" width="{w}" height="52" fill="{NAVY}" opacity=".9"/>')
    s.append(f'<text x="28" y="{h - 18}" font-family="Inter,system-ui,sans-serif" font-size="17" '
             f'fill="#fff" opacity=".85">Schematic placeholder — not to scale. '
             f'Replace with an embedded map at launch.</text>')
    s.append('</svg>')
    return write('brand/map.svg', ''.join(s))


def og_card():
    w, h = 1200, 630
    s = [svg_open(w, h, 'Aarogya Multispeciality Hospital')]
    s.append(f'''<defs><linearGradient id="o" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{NAVY_D}"/><stop offset="1" stop-color="{NAVY_L}"/>
    </linearGradient></defs>''')
    s.append(f'<rect width="{w}" height="{h}" fill="url(#o)"/>')
    for i in range(5):
        s.append(f'<circle cx="1060" cy="150" r="{90 + i * 86}" fill="none" stroke="#fff" '
                 f'stroke-width="1.5" opacity="{0.15 - i * 0.026:.3f}"/>')
    s.append(f'<path d="M86 300 h56 v52 h52 v56 h-52 v52 h-56 v-52 h-52 v-56 h52 z" fill="{TEAL_L}"/>')
    s.append(f'<text x="86" y="200" font-family="Inter,system-ui,sans-serif" font-size="22" '
             f'fill="{GOLD}" letter-spacing="3.4">DEMONSTRATION PROTOTYPE</text>')
    s.append(f'<text x="86" y="560" font-family="Plus Jakarta Sans,Inter,sans-serif" font-size="56" '
             f'font-weight="800" fill="#fff">Aarogya Multispeciality Hospital</text>')
    s.append(f'<text x="86" y="604" font-family="Inter,system-ui,sans-serif" font-size="24" '
             f'fill="#B9C8D8">Kumarapalayam, Tamil Nadu · Advanced care, close to home</text>')
    s.append('</svg>')
    return write('brand/og-card.svg', ''.join(s))


def favicon():
    s = [svg_open(64, 64, 'Aarogya')]
    s.append(f'<rect width="64" height="64" rx="14" fill="{NAVY}"/>')
    s.append(f'<path d="M24 9.5 C36 15 42 17 48 17.5 v22 C48 51 40 57 32 61 '
             f'C24 57 16 51 16 39.5 v-22 C22 17 28 15 32 9.5 z" fill="none" '
             f'stroke="{GOLD}" stroke-width="2" opacity=".8" transform="translate(0,-2)"/>')
    s.append('<path d="M28 22h8v7h7v8h-7v7h-8v-7h-7v-8h7z" fill="#fff"/>')
    s.append('</svg>')
    return write('brand/favicon.svg', ''.join(s))


# ---------------------------------------------------------------------------
# Manifest of everything to build
# ---------------------------------------------------------------------------
HEROES = [
    ('hero-1', 'Hospital building exterior placeholder', 0),
    ('hero-2', 'Clinical care placeholder', 1),
    ('hero-3', 'Patient care placeholder', 2),
]

FACILITIES = [
    ('ot', 'Modular operation theatre'),
    ('icu', 'Intensive care unit'),
    ('room', 'Patient room'),
    ('lab', 'Diagnostic laboratory'),
    ('emergency', 'Emergency department'),
    ('radiology', 'Radiology and imaging'),
    ('reception', 'Reception and waiting area'),
    ('dialysis', 'Dialysis unit'),
    ('pharmacy', 'Pharmacy'),
    ('exterior', 'Hospital exterior'),
    ('ambulance', 'Ambulance bay'),
    ('physio', 'Physiotherapy and rehabilitation gym'),
    ('cathlab', 'Catheterisation laboratory'),
    ('nicu', 'Neonatal intensive care unit'),
    ('endoscopy', 'Endoscopy suite'),
    ('consult', 'Consultation room'),
]

COE = ['cardiology', 'orthopaedics', 'neurology', 'obgyn', 'oncology', 'emergency-coe']

ARTICLES = [
    ('chest-pain', 'Chest pain article image'),
    ('diabetes', 'Diabetes article image'),
    ('stroke', 'Stroke article image'),
    ('antenatal', 'Antenatal care article image'),
    ('stones', 'Kidney stones article image'),
    ('knee', 'Knee pain article image'),
    ('dengue', 'Dengue fever article image'),
    ('inhaler', 'Inhaler technique article image'),
    ('visit', 'First visit article image'),
]

DOCTORS = [
    ('dr-arunkumar-selvaraj', 'Dr. Arunkumar Selvaraj'),
    ('dr-priya-lakshmanan', 'Dr. Priya Lakshmanan'),
    ('dr-mohan-raj-veerappan', 'Dr. Mohan Raj Veerappan'),
    ('dr-sathish-kumar-palanivel', 'Dr. Sathish Kumar Palanivel'),
    ('dr-revathi-nagarajan', 'Dr. Revathi Nagarajan'),
    ('dr-karthikeyan-subramani', 'Dr. Karthikeyan Subramani'),
    ('dr-meenakshi-sundaram-r', 'Dr. Meenakshi Sundaram R'),
    ('dr-divya-bharathi-kannan', 'Dr. Divya Bharathi Kannan'),
    ('dr-senthil-nathan-ramalingam', 'Dr. Senthil Nathan Ramalingam'),
    ('dr-anitha-chellapandian', 'Dr. Anitha Chellapandian'),
    ('dr-vignesh-arumugam', 'Dr. Vignesh Arumugam'),
    ('dr-balamurugan-ganesan', 'Dr. Balamurugan Ganesan'),
    ('dr-hemalatha-varadarajan', 'Dr. Hemalatha Varadarajan'),
    ('dr-rajesh-thangavel', 'Dr. Rajesh Thangavel'),
    ('dr-nandhini-krishnamoorthy', 'Dr. Nandhini Krishnamoorthy'),
    ('dr-ashok-vasanthakumar', 'Dr. Ashok Vasanthakumar'),
    ('dr-suresh-babu-natarajan', 'Dr. Suresh Babu Natarajan'),
    ('dr-kavitha-rajendran', 'Dr. Kavitha Rajendran'),
    ('dr-praveen-kumar-devaraj', 'Dr. Praveen Kumar Devaraj'),
    ('dr-shalini-muthukumar', 'Dr. Shalini Muthukumar'),
    ('dr-gopinath-elangovan', 'Dr. Gopinath Elangovan'),
    ('dr-sangeetha-pandian', 'Dr. Sangeetha Pandian'),
    ('dr-manikandan-perumal', 'Dr. Manikandan Perumal'),
    ('dr-aravind-chandrasekar', 'Dr. Aravind Chandrasekar'),
    ('dr-yogeshwaran-sivakumar', 'Dr. Yogeshwaran Sivakumar'),
    ('dr-jayanthi-srinivasan', 'Dr. Jayanthi Srinivasan'),
    ('dr-dhanasekaran-murugesan', 'Dr. Dhanasekaran Murugesan'),
    ('leader-chairman', 'Dr. Ramasamy Velayutham'),
    ('leader-md', 'Dr. Lalitha Ramasamy'),
    ('leader-coo', 'Mr. Thirumurugan Balasubramaniam'),
    ('leader-nursing', 'Mrs. Josephine Mary'),
    ('patient-avatar', 'Patient'),
]


def main():
    made = []
    for n, t, v in HEROES:
        made.append(hero(n, t, v))
    for n, t in FACILITIES:
        made.append(facility(n, t))
    for n in COE:
        made.append(facility(n, 'Centre of excellence image placeholder'))
    for n, t in ARTICLES:
        made.append(article(n, t))
    for slug, nm in DOCTORS:
        made.append(portrait(slug, nm))
    made.append(map_card())
    made.append(og_card())
    made.append(favicon())
    print(f'Generated {len(made)} SVG assets under assets/images/')
    for p in made:
        print('  ', p)


if __name__ == '__main__':
    main()
