import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,vue}",
    "./components/**/*.{js,ts,jsx,tsx,vue}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue"
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
} as Config & {
  daisyui: {
    themes: string[]
    base: boolean
    styled: boolean
    utils: boolean
  }
};

// Adding daisyUI config
(config as any).daisyui = {
  themes: ["light", "dark"],
  base: true,
  styled: true,
  utils: true,
};

export default config;
