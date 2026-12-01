// Default effect layout for studio.html. It loads for the Lilisette art and clips
// (any image or clip whose name matches "match") until you place your own effects with E;
// your saved per-image layout always wins. Deleting the saved layout (localStorage key "jl-fx:<name>")
// brings these defaults back.
//
// Positions are fractions of art/lilisette-arcade-window-v2.png (1672x941, same framing as the clips).
// emit: t = steam | flame | glow, s = size, a = strength (1 = normal).
// No rain: a clear starry night over Jeuno. "Embers" are drawn as golden lantern sparks.
window.DEFAULT_FX = {
  match: /lilisette-/i,
  aspect: 1672 / 941,
  fx: {
    emit: [
      { t: "steam", x: .468, y: .395, s: .6, a: .55 },  // teacup (pose A)
      { t: "glow",  x: .038, y: .125, s: .9, a: .6 },   // wall lantern, top left
      { t: "glow",  x: .018, y: .800, s: .8, a: .55 },  // floor lantern, bottom left
      { t: "glow",  x: .772, y: .468, s: .5, a: .45 },  // amber crystal at the foot of the twin spire
      { t: "glow",  x: .862, y: .178, s: .35, a: .35 }, // airship lanterns
      { t: "glow",  x: .780, y: .660, s: .7, a: .3 },   // lit arcade below
    ],
    rain: [],
  },
  settings: { dust: 30, embers: 8, snow: 0 },
  // Moonshade Tango albums: the studio adds 80 more sparks and a crimson glow from below.
  metal: { settings: { dust: 34, embers: 18 }, glow: 1.25 },
};
