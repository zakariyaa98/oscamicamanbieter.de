import { Fraunces } from "next/font/google";

// Homepage-only display serif. Loaded here (not in the root layout) so the
// typography of every other route stays exactly as it was.
export const displaySerif = Fraunces({
  subsets: ["latin"],
  weight: "500",
  style: "normal",
  display: "swap",
  variable: "--font-home-display",
});
