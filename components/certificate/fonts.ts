import { Montserrat, Open_Sans, Quattrocento } from "next/font/google";

const display = Quattrocento({
  weight: "400",
  subsets: ["latin"],
  variable: "--cert-font-display",
  fallback: ["Georgia", "serif"],
});

const label = Montserrat({
  subsets: ["latin"],
  variable: "--cert-font-label",
  fallback: ["system-ui", "sans-serif"],
});

const body = Open_Sans({
  subsets: ["latin"],
  variable: "--cert-font-body",
  fallback: ["system-ui", "sans-serif"],
});

export const certificateFonts = `${display.variable} ${label.variable} ${body.variable}`;
