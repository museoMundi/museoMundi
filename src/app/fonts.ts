import localFont from "next/font/local";

// Fuentes del sistema (woff2 con subconjunto latino y acentos del español), servidas por next/font.
// Las tres de la identidad base se precargan; las de época solo se descargan cuando se usan.

export const newsreader = localFont({
  src: [
    { path: "./fonts/Newsreader-Variable.woff2", weight: "200 800", style: "normal" },
    { path: "./fonts/Newsreader-Variable-Italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--ff-newsreader",
  display: "swap",
});

export const hanken = localFont({
  src: [
    { path: "./fonts/HankenGrotesk-Variable.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/HankenGrotesk-Variable-Italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--ff-hanken",
  display: "swap",
});

export const plexMono = localFont({
  src: [
    { path: "./fonts/IBMPlexMono-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IBMPlexMono-Medium.woff2", weight: "500", style: "normal" },
  ],
  variable: "--ff-plex-mono",
  display: "swap",
});

export const cormorant = localFont({
  src: [
    { path: "./fonts/CormorantGaramond-Variable.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/CormorantGaramond-Variable-Italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--ff-cormorant",
  display: "swap",
  preload: false,
});

export const fell = localFont({
  src: [
    { path: "./fonts/IMFellEnglish-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IMFellEnglish-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--ff-fell",
  display: "swap",
  preload: false,
});

export const bodoni = localFont({
  src: [
    { path: "./fonts/BodoniModa-Variable.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/BodoniModa-Variable-Italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--ff-bodoni",
  display: "swap",
  preload: false,
});

export const fraunces = localFont({
  src: [{ path: "./fonts/Fraunces-Variable.woff2", weight: "100 900", style: "normal" }],
  variable: "--ff-fraunces",
  display: "swap",
  preload: false,
});

export const jost = localFont({
  src: [{ path: "./fonts/Jost-Variable.woff2", weight: "100 900", style: "normal" }],
  variable: "--ff-jost",
  display: "swap",
  preload: false,
});

// Mesopotamia: capitales de serifa abocinada, como letras grabadas en piedra (Marcellus, OFL).
export const marcellus = localFont({
  src: [{ path: "./fonts/Marcellus-Regular.woff2", weight: "400", style: "normal" }],
  variable: "--ff-marcellus",
  display: "swap",
  preload: false,
});

export const fontVariables = [newsreader, hanken, plexMono, cormorant, fell, bodoni, fraunces, jost, marcellus]
  .map((f) => f.variable)
  .join(" ");
