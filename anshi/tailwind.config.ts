import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./config/**/*.ts"],
  theme: {
    extend: {
      colors: {
        main: "#F8F4ED",   // main background
        sub: "#E8DCCB",    // secondary background
        accent: "#C5A46D", // primary accent (lines, ornaments, highlights)
        btn: "#A88756",    // buttons
        ink: "#29231F",    // typography
        gold: "#7F6232",   // darker accent shade for small accent text (meets WCAG AA on main/sub)
      },
      fontFamily: { display: ["var(--font-display)", "Georgia", "serif"], sans: ["var(--font-body)", "system-ui", "sans-serif"], accent: ["var(--font-accent)", "Georgia", "serif"] },
      keyframes: { marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } } },
      animation: { marquee: "marquee 38s linear infinite" },
    },
  },
  plugins: [],
};
export default config;
