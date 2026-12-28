// Design tokens. This object is the single source of truth: it feeds Ant Design's theme, the CSS variables used by
// styles.css, and the chart colours.
//
// The look is taken from a toll plaza: green guide signs with white letters, grey asphalt, and lane signals. Colour
// keeps the meaning it has on the road: green passes, amber is a warning or a limit, red is closed.
//
// Contrast: every text colour has at least 4.5:1 on bg, surface and hover; marks (dots, lines) at least 3:1.
export type Mode = "dark" | "light";

export interface Palette {
  bg: string;
  surface: string; // inputs, dialogs, popups
  hover: string;
  border: string;
  grid: string; // chart grid lines
  edge: string; // quiet markers
  text: string;
  textMuted: string;
  data: string; // traffic that passes, and links
  ok: string;
  warn: string; // 4xx, and tasks stopped by their cap
  err: string; // 5xx and "down"
  sign: string; // the guide sign: navigation and main buttons, always with white letters
  signHover: string;
  road: string; // asphalt under the lanes, always dark
  roadMuted: string; // quiet text on the asphalt
}

export const palettes: Record<Mode, Palette> = {
  light: {
    bg: "#f4f6f5",
    surface: "#ffffff",
    hover: "#e6ebe8",
    border: "#cbd3cf",
    grid: "#dfe5e2",
    edge: "#84908a",
    text: "#14201b",
    textMuted: "#52605a",
    data: "#00694b",
    ok: "#00694b",
    warn: "#855300",
    err: "#b8281c",
    sign: "#00694b",
    signHover: "#00573e",
    road: "#33393d",
    roadMuted: "#c0c7c5",
  },
  dark: {
    bg: "#24292c",
    surface: "#2d3337",
    hover: "#363d41",
    border: "#475056",
    grid: "#343b3f",
    edge: "#7d888d",
    text: "#f3f5f4",
    textMuted: "#b3bcb9",
    data: "#63cfa2",
    ok: "#63cfa2",
    warn: "#ffc72c",
    err: "#ff8f80",
    sign: "#00694b",
    signHover: "#007d59",
    road: "#171a1c",
    roadMuted: "#aeb7b4",
  },
};

// The lamps of a lane signal and the stripes of a barrier. They sit on a black housing, so both themes share them.
export const LAMP = { go: "#3ddc84", caution: "#ffc72c", stop: "#ff4b3a", off: "#3a4044", housing: "#0b0d0e" };

// Overpass is an open version of the typeface on American road signs.
export const FONT_SANS = "'Overpass Variable', -apple-system, 'Segoe UI', Roboto, sans-serif";
export const FONT_MONO = "'Overpass Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace";
export const RADIUS = 6;
