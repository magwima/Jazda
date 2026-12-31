/* =====================================================================
   JAZDA! WORLD TOUR: authored race tracks.
   Pure data plus a validator, no DOM, so it runs in the game and in
   Node unit tests alike. The game turns each track into segments in
   buildTrack() (index.html, applyWorld).

   Positions are in road segments (1 segment = 2 m; a race runs at
   roughly 20 to 30 segments a second, so 3,400 segments is about two
   and a half minutes).

   road      authored road pieces: [enter, hold, leave, curve, height]
             (curve: + right / - left; height: rise in segments over the piece)
   sections  the set pieces, each with a type:
     zone        street kind for a stretch: tram (tracks in the middle lane), bridge, harbour, square
     boxes       power-up boxes across the given lanes
     crossing    vehicles cross the road on a timer; signals flash before they come
     jump        an intersection jump: kickers in every lane, cross traffic underneath
     deck        a raised lane (rooftops, viaduct, scaffold, footbridge, platform) with a ramp up,
                 optional gaps to jump, stars/pads/rails/boxes on top, and moving platforms (osc)
     tunnel      an underpass or metro passage: lit walls and ceiling
     construction a works zone: barriers narrow the street, cones mark the gap
     island      a fork: a long divider in the middle lane; left and right routes carry different rewards
     rails, pads, slick   hand-placed rails, boost pad lines and oil / water patches
     rhythm      beat pads: pads that pulse to the music; hit them on the beat to chain a bigger boost
     trickzone   landed tricks fill your boost (skate-park sections)
     movers      market carts and scooters that cross lanes back and forth
     descent     a steep downhill: gravity adds speed
     crowd       spectators along both sides
   ===================================================================== */
(function (root) {
"use strict";

const TRACKS = {
  /* ---------- 01 WARSAW NEON RUSH (flagship) ---------- */
  neon: {
    n: 1, name: "Warsaw Neon Rush", pl: "Neonowa Warszawa", city: "warsaw", country: "Poland", flag: "PL",
    signature: "Timed tram crossings and elevated rooftop shortcuts",
    blurb: "Midnight in the city centre. Neon over the shop fronts, trams on the clock, and a roof line that is faster if you dare.",
    tod: "night", weather: "clear", look: "neon", seed: 91011, len: 3400, music: "warsaw",
    colors: ["#2a1f6e", "#7a3cff", "#ffc445"],
    road: [
      [10, 60, 10, 0, 0], [20, 60, 20, 3.2, 6], [10, 120, 10, 0, -4], [25, 70, 25, -4.2, 0],
      [10, 160, 10, 0, 10], [20, 60, 20, 2.6, -8], [10, 90, 10, 0, 0], [20, 80, 20, -3.4, -10],
      [10, 200, 10, 0, 0], [25, 60, 25, 4.6, 12], [10, 120, 10, 0, -6], [20, 70, 20, -2.8, 0],
      [10, 240, 10, 0, 0], [25, 80, 25, 3.8, -12], [10, 150, 10, 0, 8], [20, 60, 20, -4.4, 0],
      [10, 200, 10, 0, 0], [20, 70, 20, 2.4, -6], [10, 160, 10, 0, 0], [20, 80, 20, -3, 4],
      [10, 400, 10, 0, 0]
    ],
    sections: [
      { type: "crowd", at: 0, len: 90 },
      { type: "boxes", at: 130, lanes: [0, 1, 2] },
      { type: "zone", kind: "tram", at: 180, len: 220 },
      { type: "crossing", at: 330, kind: "tram", period: 5.6, dur: 2.0, phase: 0.4 },
      { type: "deck", at: 470, len: 190, lane: 2, h: 760, inLen: 16, kind: "roof", gaps: [[70, 9]], stars: true, pads: [30, 120], box: 150 },
      { type: "jump", at: 760, kind: "car", period: 2.4, dur: 1.1 },
      { type: "boxes", at: 860, lanes: [0, 2] },
      { type: "crossing", at: 960, kind: "tram", period: 6.0, dur: 2.1, phase: 2.2, dir: -1 },
      { type: "tunnel", at: 1060, len: 170, light: "#7a3cff" },
      { type: "slick", at: 1120, lane: 0, kind: "water" }, { type: "slick", at: 1160, lane: 2, kind: "water" },
      { type: "boxes", at: 1180, lanes: [1] },
      { type: "construction", at: 1330, len: 150, open: [2, 2, 1, 0, 0] },
      { type: "deck", at: 1350, len: 120, lane: 0, h: 520, inLen: 12, kind: "scaffold", rail: [20, 70], stars: true },
      { type: "boxes", at: 1560, lanes: [0, 1, 2] },
      { type: "zone", kind: "tram", at: 1600, len: 200 },
      { type: "crossing", at: 1700, kind: "tram", period: 5.2, dur: 1.9, phase: 1.0 },
      { type: "deck", at: 1860, len: 260, lane: 0, h: 820, inLen: 16, kind: "roof", gaps: [[80, 9], [170, 9]], stars: true, pads: [40, 130, 220], box: 200 },
      { type: "rails", at: 1900, lane: 2, len: 40 },
      { type: "jump", at: 2260, kind: "bus", period: 3.0, dur: 1.5 },
      { type: "boxes", at: 2350, lanes: [0, 1, 2] },
      { type: "tunnel", at: 2420, len: 140, light: "#ffc445" },
      { type: "crossing", at: 2620, kind: "tram", period: 5.8, dur: 2.0, phase: 3.0, dir: -1 },
      { type: "deck", at: 2760, len: 180, lane: 1, h: 700, inLen: 16, outLen: 16, kind: "viaduct", stars: true, pads: [60, 120] },
      { type: "boxes", at: 3000, lanes: [0, 2] },
      { type: "crossing", at: 3150, kind: "tram", period: 5.0, dur: 1.8, phase: 0.2 },
      { type: "crowd", at: 3300, len: 140 }
    ]
  },

  /* ---------- 02 KRAKÓW ROYAL RUN ---------- */
  royal: {
    n: 2, name: "Kraków Royal Run", pl: "Królewski Kraków", city: "krakow", country: "Poland", flag: "PL",
    signature: "Branching historic streets and castle courtyard routes",
    blurb: "Down the Royal Road at golden hour: the old streets split around market halls and the castle courtyard. Pick a line.",
    tod: "sunset", weather: "clear", look: "royal", seed: 22022, len: 3300, music: "krakow",
    colors: ["#c8873a", "#e9dec6", "#7a2a2a"],
    road: [
      [10, 80, 10, 0, 0], [25, 60, 25, -3.6, 8], [10, 140, 10, 0, 0], [20, 70, 20, 4.2, -6],
      [10, 120, 10, 0, 12], [25, 60, 25, -2.8, 0], [10, 200, 10, 0, 0], [20, 80, 20, 3.4, 10],
      [10, 150, 10, 0, -14], [25, 70, 25, -4.6, 0], [10, 220, 10, 0, 0], [20, 60, 20, 2.6, 6],
      [10, 180, 10, 0, 0], [25, 80, 25, -3.2, -8], [10, 260, 10, 0, 0], [20, 70, 20, 3.8, 0],
      [10, 600, 10, 0, 0]
    ],
    sections: [
      { type: "crowd", at: 0, len: 90 },
      { type: "boxes", at: 140, lanes: [0, 1, 2] },
      { type: "zone", kind: "square", at: 300, len: 260 },
      { type: "island", at: 320, len: 200, left: "rails", right: "pads" },
      { type: "boxes", at: 600, lanes: [0, 2] },
      { type: "zone", kind: "tram", at: 700, len: 200 },
      { type: "crossing", at: 820, kind: "tram", period: 6.2, dur: 2.0, phase: 1.5 },
      { type: "deck", at: 1000, len: 170, lane: 2, h: 640, inLen: 14, outLen: 14, kind: "rampart", stars: true, rail: [40, 60] },
      { type: "island", at: 1300, len: 240, left: "pads", right: "stars", court: true },
      { type: "zone", kind: "square", at: 1290, len: 270 },
      { type: "boxes", at: 1620, lanes: [0, 1, 2] },
      { type: "rails", at: 1700, lane: 0, len: 44, ledge: true }, { type: "rails", at: 1760, lane: 2, len: 40 },
      { type: "jump", at: 1900, kind: "car", period: 2.6, dur: 1.1 },
      { type: "island", at: 2100, len: 260, left: "rails", right: "pads" },
      { type: "zone", kind: "bridge", at: 2480, len: 60 },
      { type: "boxes", at: 2600, lanes: [1] },
      { type: "deck", at: 2700, len: 180, lane: 0, h: 700, inLen: 16, outLen: 16, kind: "rampart", stars: true, pads: [60, 120] },
      { type: "crossing", at: 3000, kind: "tram", period: 5.4, dur: 1.9, phase: 0.6, dir: -1 },
      { type: "crowd", at: 3180, len: 140 }
    ]
  },

  /* ---------- 03 GDAŃSK BALTIC BLAST ---------- */
  baltic: {
    n: 3, name: "Gdańsk Baltic Blast", pl: "Bałtycki Gdańsk", city: "gdansk", country: "Poland", flag: "PL",
    signature: "Moving industrial platforms and dockside jumps",
    blurb: "Shipyard cranes, red brick and salt wind. Ride the lifting platforms and jump the dock gaps while the containers swing.",
    tod: "dawn", weather: "clear", look: "baltic", seed: 33033, len: 3400, music: "gdansk",
    colors: ["#2f5878", "#e8743a", "#e8e4dc"],
    road: [
      [10, 70, 10, 0, 0], [20, 80, 20, 3.2, 0], [10, 160, 10, 0, 6], [20, 60, 20, -3.8, -6],
      [10, 200, 10, 0, 0], [25, 70, 25, 2.6, 8], [10, 140, 10, 0, 0], [20, 80, 20, -4.2, -8],
      [10, 220, 10, 0, 0], [25, 60, 25, 3.6, 0], [10, 180, 10, 0, 10], [20, 70, 20, -2.4, -10],
      [10, 240, 10, 0, 0], [20, 60, 20, 4.0, 0], [10, 500, 10, 0, 0]
    ],
    sections: [
      { type: "crowd", at: 0, len: 90 },
      { type: "boxes", at: 130, lanes: [0, 1, 2] },
      { type: "zone", kind: "harbour", at: 220, len: 520 },
      { type: "deck", at: 300, len: 170, lane: 2, h: 560, inLen: 14, kind: "platform", osc: { amp: 220, per: 3.2, ph: 0 }, stars: true, gaps: [[80, 8]] },
      { type: "crossing", at: 560, kind: "container", period: 4.6, dur: 1.8, phase: 0.8 },
      { type: "jump", at: 700, kind: "truck", period: 3.0, dur: 1.4 },
      { type: "boxes", at: 820, lanes: [0, 2] },
      { type: "deck", at: 960, len: 220, lane: 0, h: 640, inLen: 14, kind: "platform", osc: { amp: 260, per: 3.8, ph: 1.2 }, gaps: [[70, 8], [150, 8]], stars: true, pads: [110], box: 190 },
      { type: "slick", at: 1060, lane: 1, kind: "oil" }, { type: "slick", at: 1100, lane: 2, kind: "water" },
      { type: "zone", kind: "tram", at: 1300, len: 200 },
      { type: "crossing", at: 1420, kind: "tram", period: 5.8, dur: 2.0, phase: 2 },
      { type: "boxes", at: 1560, lanes: [0, 1, 2] },
      { type: "zone", kind: "harbour", at: 1650, len: 700 },
      { type: "deck", at: 1700, len: 200, lane: 1, h: 600, inLen: 16, kind: "platform", osc: { amp: 200, per: 3.0, ph: 2.1 }, gaps: [[100, 8]], stars: true, rail: [20, 50] },
      { type: "crossing", at: 2000, kind: "container", period: 4.2, dur: 1.6, phase: 1.4, dir: -1 },
      { type: "jump", at: 2140, kind: "truck", period: 2.8, dur: 1.3 },
      { type: "deck", at: 2300, len: 180, lane: 2, h: 680, inLen: 14, kind: "platform", osc: { amp: 240, per: 3.4, ph: 0.4 }, gaps: [[60, 8], [120, 8]], stars: true, box: 170 },
      { type: "boxes", at: 2600, lanes: [0, 2] },
      { type: "rails", at: 2700, lane: 0, len: 46 }, { type: "rails", at: 2760, lane: 2, len: 40, ledge: true },
      { type: "crossing", at: 3000, kind: "container", period: 4.0, dur: 1.6, phase: 0.2 },
      { type: "crowd", at: 3280, len: 140 }
    ]
  },

  /* ---------- 04 WROCŁAW RIVER RIOT ---------- */
  river: {
    n: 4, name: "Wrocław River Riot", pl: "Rzeczny Wrocław", city: "wroclaw", country: "Poland", flag: "PL",
    signature: "Bridge shortcuts and technical grind routes",
    blurb: "Island to island across the Odra. Footbridges arch over the traffic and every railing is a grind line, if you can hold it.",
    tod: "day", weather: "clear", look: "river", seed: 44044, len: 3300, music: "wroclaw",
    colors: ["#2f6fb8", "#f0c84a", "#3f9a5a"],
    road: [
      [10, 70, 10, 0, 0], [25, 60, 25, -4.4, 0], [10, 130, 10, 0, 4], [25, 60, 25, 5.0, -4],
      [10, 120, 10, 0, 0], [25, 70, 25, -3.8, 6], [10, 160, 10, 0, -6], [25, 60, 25, 4.6, 0],
      [10, 140, 10, 0, 0], [25, 80, 25, -5.0, 0], [10, 200, 10, 0, 8], [25, 60, 25, 3.4, -8],
      [10, 180, 10, 0, 0], [25, 70, 25, -4.2, 0], [10, 160, 10, 0, 0], [25, 60, 25, 4.0, 0],
      [10, 500, 10, 0, 0]
    ],
    sections: [
      { type: "crowd", at: 0, len: 90 },
      { type: "boxes", at: 120, lanes: [0, 1, 2] },
      { type: "rails", at: 200, lane: 0, len: 50 }, { type: "rails", at: 270, lane: 2, len: 44, ledge: true },
      { type: "zone", kind: "bridge", at: 380, len: 120 },
      { type: "deck", at: 380, len: 110, lane: 2, h: 620, inLen: 14, outLen: 14, kind: "footbridge", rail: [16, 70] },
      { type: "zone", kind: "tram", at: 600, len: 220 },
      { type: "crossing", at: 720, kind: "tram", period: 5.6, dur: 2.0, phase: 1 },
      { type: "boxes", at: 860, lanes: [0, 2] },
      { type: "rails", at: 940, lane: 1, len: 60 }, { type: "rails", at: 1020, lane: 0, len: 40 }, { type: "rails", at: 1070, lane: 2, len: 40 },
      { type: "zone", kind: "bridge", at: 1200, len: 140 },
      { type: "deck", at: 1200, len: 130, lane: 0, h: 680, inLen: 14, outLen: 14, kind: "footbridge", rail: [14, 90], stars: true },
      { type: "jump", at: 1480, kind: "car", period: 2.4, dur: 1.0 },
      { type: "boxes", at: 1600, lanes: [0, 1, 2] },
      { type: "rails", at: 1700, lane: 2, len: 70, ledge: true }, { type: "rails", at: 1800, lane: 0, len: 50 },
      { type: "zone", kind: "bridge", at: 1950, len: 140 },
      { type: "deck", at: 1950, len: 130, lane: 1, h: 700, inLen: 14, outLen: 14, kind: "footbridge", rail: [14, 90], pads: [110] },
      { type: "zone", kind: "tram", at: 2200, len: 200 },
      { type: "crossing", at: 2320, kind: "tram", period: 5.2, dur: 1.9, phase: 2.6, dir: -1 },
      { type: "boxes", at: 2480, lanes: [1] },
      { type: "zone", kind: "bridge", at: 2600, len: 140 },
      { type: "deck", at: 2600, len: 130, lane: 2, h: 680, inLen: 14, outLen: 14, kind: "footbridge", rail: [14, 90], stars: true },
      { type: "rails", at: 2850, lane: 0, len: 60 }, { type: "rails", at: 2930, lane: 2, len: 50 },
      { type: "crowd", at: 3180, len: 140 }
    ]
  },

  /* ---------- 05 BROOKLYN BLOCK PARTY ---------- */
  brooklyn: {
    n: 5, name: "Brooklyn Block Party", pl: "Brooklyn", city: "brooklyn", country: "USA", flag: "US",
    signature: "Rhythm boost sections and elevated railway shortcuts",
    blurb: "A summer block party under the elevated line: brownstones, stoops and a sound system. Hit the pads on the beat.",
    tod: "sunset", weather: "clear", look: "block", seed: 55055, len: 3400, music: "brooklyn",
    colors: ["#b8452e", "#ffc445", "#2a6ae8"],
    road: [
      [10, 80, 10, 0, 0], [20, 60, 20, 2.4, 0], [10, 200, 10, 0, 4], [20, 70, 20, -3.0, -4],
      [10, 220, 10, 0, 0], [20, 60, 20, 3.2, 6], [10, 180, 10, 0, -6], [20, 80, 20, -2.6, 0],
      [10, 260, 10, 0, 0], [20, 60, 20, 3.6, 0], [10, 200, 10, 0, 4], [20, 70, 20, -3.4, -4],
      [10, 240, 10, 0, 0], [20, 60, 20, 2.8, 0], [10, 500, 10, 0, 0]
    ],
    sections: [
      { type: "crowd", at: 0, len: 120 },
      { type: "boxes", at: 140, lanes: [0, 1, 2] },
      { type: "rhythm", at: 260, len: 160 },
      { type: "deck", at: 520, len: 300, lane: 1, h: 820, inLen: 18, outLen: 18, kind: "elevated", stars: true, pads: [80, 200], box: 260, gaps: [[140, 9]] },
      { type: "crowd", at: 560, len: 200 },
      { type: "jump", at: 960, kind: "car", period: 2.2, dur: 1.0 },
      { type: "boxes", at: 1060, lanes: [0, 2] },
      { type: "rhythm", at: 1160, len: 200 },
      { type: "crossing", at: 1450, kind: "bus", period: 4.6, dur: 1.7, phase: 1 },
      { type: "deck", at: 1600, len: 320, lane: 2, h: 860, inLen: 18, outLen: 18, kind: "elevated", stars: true, rail: [60, 80], pads: [180, 260], gaps: [[150, 9]] },
      { type: "crowd", at: 1700, len: 220 },
      { type: "boxes", at: 2050, lanes: [0, 1, 2] },
      { type: "rhythm", at: 2150, len: 200 },
      { type: "jump", at: 2450, kind: "car", period: 2.4, dur: 1.0 },
      { type: "deck", at: 2600, len: 260, lane: 0, h: 820, inLen: 18, outLen: 18, kind: "elevated", stars: true, pads: [60, 160], box: 220 },
      { type: "crossing", at: 3020, kind: "bus", period: 4.4, dur: 1.6, phase: 0.4, dir: -1 },
      { type: "crowd", at: 3200, len: 200 }
    ]
  },

  /* ---------- 06 ATLANTA STREET LEGENDS ---------- */
  atlanta: {
    n: 6, name: "Atlanta Street Legends", pl: "Atlanta", city: "atlanta", country: "USA", flag: "US",
    signature: "Trick-based boost chains through skate parks",
    blurb: "Warm night under the downtown towers, oak trees and string lights. Through the parks, every clean trick fills your boost.",
    tod: "night", weather: "clear", look: "legends", seed: 66066, len: 3400, music: "atlanta",
    colors: ["#e8743a", "#7a3cff", "#3f9a5a"],
    road: [
      [10, 80, 10, 0, 0], [25, 60, 25, -3.0, 10], [10, 180, 10, 0, 0], [25, 70, 25, 3.6, -10],
      [10, 200, 10, 0, 0], [25, 60, 25, -2.8, 12], [10, 220, 10, 0, -6], [25, 80, 25, 3.2, 0],
      [10, 240, 10, 0, 0], [25, 60, 25, -3.8, -8], [10, 200, 10, 0, 8], [25, 70, 25, 2.6, 0],
      [10, 220, 10, 0, 0], [25, 60, 25, -3.2, 0], [10, 450, 10, 0, 0]
    ],
    sections: [
      { type: "crowd", at: 0, len: 100 },
      { type: "boxes", at: 140, lanes: [0, 1, 2] },
      { type: "trickzone", at: 260, len: 320 },
      { type: "deck", at: 620, len: 160, lane: 2, h: 640, inLen: 14, kind: "garage", stars: true, pads: [60], gaps: [[90, 8]] },
      { type: "jump", at: 900, kind: "car", period: 2.4, dur: 1.0 },
      { type: "boxes", at: 1000, lanes: [0, 2] },
      { type: "trickzone", at: 1100, len: 360 },
      { type: "crossing", at: 1560, kind: "bus", period: 4.8, dur: 1.7, phase: 0.6 },
      { type: "deck", at: 1700, len: 220, lane: 0, h: 700, inLen: 16, outLen: 16, kind: "garage", stars: true, rail: [40, 70], box: 160 },
      { type: "boxes", at: 2020, lanes: [0, 1, 2] },
      { type: "trickzone", at: 2100, len: 380 },
      { type: "jump", at: 2560, kind: "car", period: 2.2, dur: 1.0 },
      { type: "deck", at: 2700, len: 180, lane: 1, h: 680, inLen: 14, kind: "stage", stars: true, pads: [40, 120] },
      { type: "crowd", at: 2700, len: 220 },
      { type: "crowd", at: 3220, len: 160 }
    ]
  },

  /* ---------- 07 LAGOS ELECTRIC ---------- */
  lagos: {
    n: 7, name: "Lagos Electric", pl: "Lagos", city: "lagos", country: "Nigeria", flag: "NG",
    signature: "Dynamic market routes and moving obstacles",
    blurb: "Bright afternoon on the island: market stalls under umbrellas, yellow buses and the lagoon breeze. The street moves; move with it.",
    tod: "day", weather: "clear", look: "electric", seed: 77077, len: 3400, music: "lagos",
    colors: ["#2ab07a", "#ffc445", "#e83a43"],
    road: [
      [10, 80, 10, 0, 0], [25, 60, 25, 3.0, 4], [10, 200, 10, 0, 0], [25, 70, 25, -3.6, -4],
      [10, 160, 10, 0, 0], [25, 60, 25, 4.0, 6], [10, 240, 10, 0, -6], [25, 80, 25, -2.8, 0],
      [10, 200, 10, 0, 0], [25, 60, 25, 3.4, 0], [10, 260, 10, 0, 4], [25, 70, 25, -3.0, -4],
      [10, 200, 10, 0, 0], [25, 60, 25, 2.6, 0], [10, 450, 10, 0, 0]
    ],
    sections: [
      { type: "crowd", at: 0, len: 100 },
      { type: "boxes", at: 140, lanes: [0, 1, 2] },
      { type: "zone", kind: "square", at: 260, len: 300 },
      { type: "movers", at: 280, len: 260, n: 7, kind: "cart" },
      { type: "crossing", at: 660, kind: "bus", period: 4.4, dur: 1.6, phase: 1.2 },
      { type: "deck", at: 800, len: 260, lane: 2, h: 860, inLen: 18, outLen: 18, kind: "expressway", stars: true, pads: [60, 180], box: 220 },
      { type: "boxes", at: 1150, lanes: [0, 2] },
      { type: "zone", kind: "square", at: 1250, len: 320 },
      { type: "movers", at: 1270, len: 280, n: 8, kind: "scooter" },
      { type: "island", at: 1620, len: 220, left: "pads", right: "rails" },
      { type: "jump", at: 1950, kind: "bus", period: 3.0, dur: 1.4 },
      { type: "boxes", at: 2060, lanes: [0, 1, 2] },
      { type: "zone", kind: "square", at: 2160, len: 320 },
      { type: "movers", at: 2180, len: 280, n: 8, kind: "cart" },
      { type: "deck", at: 2560, len: 280, lane: 0, h: 860, inLen: 18, outLen: 18, kind: "expressway", stars: true, rail: [80, 70], pads: [200] },
      { type: "crossing", at: 3000, kind: "bus", period: 4.2, dur: 1.5, phase: 0.3, dir: -1 },
      { type: "crowd", at: 3220, len: 160 }
    ]
  },

  /* ---------- 08 JOHANNESBURG GOLD RUSH ---------- */
  joburg: {
    n: 8, name: "Johannesburg Gold Rush", pl: "Johannesburg", city: "joburg", country: "South Africa", flag: "ZA",
    signature: "High-risk vertical descents and interconnected grinds",
    blurb: "Golden evening over the ridge, jacarandas in bloom. Drop down the steep streets from the towers and link the grinds without touching the ground.",
    tod: "sunset", weather: "clear", look: "gold", seed: 88088, len: 3400, music: "joburg",
    colors: ["#ffc445", "#8a5ac8", "#2a2a36"],
    road: [
      [10, 80, 10, 0, 0], [20, 60, 20, 2.6, 30], [10, 160, 10, 0, 0], [25, 120, 25, -3.2, -70],
      [10, 160, 10, 0, 0], [20, 60, 20, 3.4, 30], [10, 140, 10, 0, 20], [25, 120, 25, -2.6, -80],
      [10, 200, 10, 0, 0], [20, 70, 20, 3.0, 40], [10, 160, 10, 0, 10], [25, 120, 25, -3.6, -70],
      [10, 220, 10, 0, 0], [20, 60, 20, 2.4, 0], [10, 480, 10, 0, 0]
    ],
    sections: [
      { type: "crowd", at: 0, len: 100 },
      { type: "boxes", at: 140, lanes: [0, 1, 2] },
      { type: "descent", at: 470, len: 170 },
      { type: "rails", at: 500, lane: 0, len: 40 }, { type: "rails", at: 548, lane: 1, len: 40 }, { type: "rails", at: 596, lane: 2, len: 40 },
      { type: "boxes", at: 760, lanes: [0, 2] },
      { type: "deck", at: 880, len: 200, lane: 1, h: 760, inLen: 16, kind: "overpass", stars: true, rail: [30, 60], gaps: [[110, 9]], box: 170 },
      { type: "crossing", at: 1120, kind: "bus", period: 4.4, dur: 1.6, phase: 0.8 },
      { type: "descent", at: 1270, len: 170 },
      { type: "rails", at: 1290, lane: 2, len: 42 }, { type: "rails", at: 1340, lane: 1, len: 42, ledge: true }, { type: "rails", at: 1390, lane: 0, len: 42 },
      { type: "boxes", at: 1500, lanes: [0, 1, 2] },
      { type: "jump", at: 1700, kind: "car", period: 2.4, dur: 1.0 },
      { type: "deck", at: 1820, len: 220, lane: 0, h: 800, inLen: 16, kind: "overpass", stars: true, rail: [40, 80], pads: [170] },
      { type: "descent", at: 2140, len: 170 },
      { type: "rails", at: 2160, lane: 0, len: 42 }, { type: "rails", at: 2208, lane: 1, len: 42 }, { type: "rails", at: 2256, lane: 2, len: 42, ledge: true },
      { type: "boxes", at: 2400, lanes: [0, 2] },
      { type: "crossing", at: 2600, kind: "bus", period: 4.2, dur: 1.5, phase: 0.3, dir: -1 },
      { type: "deck", at: 2760, len: 200, lane: 2, h: 780, inLen: 16, outLen: 16, kind: "overpass", stars: true, rail: [30, 70], box: 160 },
      { type: "crowd", at: 3220, len: 160 }
    ]
  }
};
const ORDER = ["neon", "royal", "baltic", "river", "brooklyn", "atlanta", "lagos", "joburg"];

/** Road pieces with their straight/hold parts stretched so the road covers the race plus a run-off. */
function roadFor(t) {
  const want = t.len + 260 - 70, fixed = t.road.reduce((a, r) => a + r[0] + r[2], 0), hold = t.road.reduce((a, r) => a + r[1], 0);
  const f = Math.max(0.5, (want - fixed) / hold);
  return t.road.map(r => [r[0], Math.max(4, Math.round(r[1] * f)), r[2], r[3], r[4]]);
}
/** Medal for a finishing place (World Tour races always have four skaters). */
const medalFor = place => place === 1 ? 3 : place === 2 ? 2 : place === 3 ? 1 : 0;
/** A track unlocks when the one before it has any medal (the first is always open). */
function unlocked(save, key) {
  const i = ORDER.indexOf(key); if (i <= 0) return i === 0;
  const prev = save && save.world && save.world[ORDER[i - 1]]; return !!(prev && prev.medal > 0);
}

/** Footprint of a section: [first segment, last segment, lanes it owns] (for overlap checks). */
function footprint(sc) {
  const all = [0, 1, 2];
  switch (sc.type) {
    case "deck": return [sc.at - (sc.inLen || 10) - 2, sc.at + sc.len + (sc.outLen || 0), [sc.lane]];
    case "crossing": return [sc.at - 4, sc.at + 4, all];
    case "jump": return [sc.at - 14, sc.at + 6, all];
    case "island": return [sc.at - 4, sc.at + sc.len + 4, all];
    case "construction": return [sc.at, sc.at + sc.len, all];
    case "boxes": return [sc.at, sc.at, sc.lanes];
    case "rails": return [sc.at - 4, sc.at + sc.len + 12, [sc.lane]];
    default: return null;
  }
}
/** Data checks: lengths, positions inside the track, road long enough, no conflicting set pieces. */
function validateTracks() {
  const errs = [];
  for (const k of ORDER) {
    const t = TRACKS[k]; if (!t) { errs.push(`${k}: missing`); continue; }
    const roadLen = 70 + t.road.reduce((a, r) => a + r[0] + r[1] + r[2], 0);
    if (roadLen < t.len * 0.7) errs.push(`${k}: road ${roadLen} too short to stretch to ${t.len}`);
    if (t.road.some(r => r.length !== 5 || r.some(v => typeof v !== "number"))) errs.push(`${k}: bad road piece`);
    if (t.len < 2600 || t.len > 5200) errs.push(`${k}: length ${t.len} outside 2–4 minutes`);
    const fps = [];
    for (const sc of t.sections) {
      if (sc.at < 0 || sc.at + (sc.len || 0) > t.len - 30 && sc.type !== "crowd") errs.push(`${k}: ${sc.type} at ${sc.at} runs past the finish`);
      if (sc.type === "deck") { if (!(sc.h >= 400 && sc.h <= 950)) errs.push(`${k}: deck h ${sc.h}`); for (const [a, b] of sc.gaps || []) if (a < 10 || a + b > sc.len - 10 || b < 6 || b > 12) errs.push(`${k}: deck gap ${a}+${b} unfair`); if (sc.osc && sc.osc.amp > sc.h - 250) errs.push(`${k}: platform moves too low`); }
      if (sc.type === "crossing" && !(sc.period >= sc.dur + 2)) errs.push(`${k}: crossing at ${sc.at} leaves under 2 s to get through`);
      const fp = footprint(sc); if (fp) fps.push([sc, fp]);
    }
    // crossings and jumps never sit on a deck climb or under a deck's slab end, and two set pieces never share lanes
    for (let i = 0; i < fps.length; i++) for (let j = i + 1; j < fps.length; j++) {
      const [a, fa] = fps[i], [b, fb] = fps[j];
      if (a.type === "boxes" || b.type === "boxes" || a.type === "rails" && b.type === "rails") continue;
      if (a.type === "deck" && b.type === "construction" || b.type === "deck" && a.type === "construction") continue;   // scaffold over the works is intended
      if (fa[0] <= fb[1] && fb[0] <= fa[1] && fa[2].some(l => fb[2].includes(l))) errs.push(`${k}: ${a.type}@${a.at} overlaps ${b.type}@${b.at}`);
    }
    if (!t.sections.some(s => s.type === "boxes")) errs.push(`${k}: no power-up boxes`);
  }
  return errs;
}

const API = { TRACKS, ORDER, roadFor, medalFor, unlocked, validateTracks, footprint };
root.JazdaTracks = API;
if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : globalThis);
