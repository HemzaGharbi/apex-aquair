import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        main: "#1A1D21",
        card: "#22262C",
        field: "#15181C",
        silver: "#D8DEE6",
        muted: "#A6B0BE",
        copper: "#C88A55",
        turq: "#24C6D8",
        danger: "#E06C75",
      },
      maxWidth: { page: "1120px" },
    },
  },
  plugins: [],
};
export default config;
