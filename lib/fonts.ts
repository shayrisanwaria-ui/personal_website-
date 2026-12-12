import { Anton } from "next/font/google";
import localFont from "next/font/local";

/**
 * Display: Anton, a free (OFL) extra-condensed grotesque, used huge and in capitals.
 * The reference portfolio's look depends on this kind of type; Fraunces was the original brief's choice.
 * TO SWAP: change this one export (and keep variable: "--font-display").
 */
export const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

/**
 * Text / UI: Satoshi, self-hosted, 400 / 500 / 700. (§4) Round 4: the only text face on the site (the serif is gone); body copy is 500, labels,
 * names and titles are 700.
 */
export const text = localFont({
  src: [
    { path: "../app/fonts/Satoshi-Regular.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/Satoshi-Medium.woff2", weight: "500", style: "normal" },
    { path: "../app/fonts/Satoshi-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-text",
  display: "swap",
});
