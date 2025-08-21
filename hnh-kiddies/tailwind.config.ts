import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./app/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./pages/**/*.{ts,tsx}",
	],
	theme: {
		extend: {
			colors: {
				brand: {
					DEFAULT: "#FF7AB6",
					pink: "#FF7AB6",
					yellow: "#FFD166",
					blue: "#3EC1D3",
					purple: "#A593E0",
					green: "#7AE582",
				}
			}
		}
	},
	plugins: [],
};

export default config;