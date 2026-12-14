import { Bebas_Neue, Onest, Poppins } from "next/font/google";

export const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  fallback: ["sans-serif"],
});

export const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  fallback: ["sans-serif"],
});

// Sentio Home's own typeface, used only inside the app mock
export const onest = Onest({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  fallback: ["system-ui", "sans-serif"],
});
