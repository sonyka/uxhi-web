import { Dela_Gothic_One, Nunito } from "next/font/google";

/**
 * The site's two typefaces, declared once.
 *
 * Their own module because two documents need them: the root layout, and
 * global-error.tsx — which replaces the root layout's <html> entirely when
 * the layout itself fails, so it has to load the fonts again rather than
 * inherit them. Declared in both places, the two would drift.
 */
const delaGothic = Dela_Gothic_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dela-gothic",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

/** For the <html> className: defines --font-dela-gothic and --font-nunito. */
export const fontVariables = `${delaGothic.variable} ${nunito.variable}`;
