import { createTheme } from "@mantine/core";

export const theme = createTheme({
  primaryColor: "brand",
  primaryShade: { light: 6, dark: 5 },
  defaultRadius: "md",

  fontFamily:
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans TC', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'",

  headings: {
    fontWeight: "700",
  },

  colors: {
    // Electric indigo accent used for highlights, links and buttons
    brand: [
      "#eef1ff",
      "#dfe5ff",
      "#c3cdfd",
      "#a6b4fb",
      "#8c9dfa",
      "#7788f7",
      "#687bf4",
      "#5a6ee4",
      "#4f61ce",
      "#4457b8",
    ],
    // Blue-tinted dark palette (replaces Mantine's default dark greys)
    dark: [
      "#d8dde5",
      "#c8cdd6",
      "#9aa2ae",
      "#6d7480",
      "#3b414d",
      "#2a2f39",
      "#22262f",
      "#151821",
      "#0f1118",
      "#0a0c11",
    ],
  },
});
