import { Google_Sans, Urbanist } from "next/font/google";

// default body font
const googleSans = Google_Sans({
  weight: ["400", "500", "600", "700"],
  adjustFontFallback: false,
});

// editorial display & UI font
const urbanist = Urbanist({
  weight: ["400", "500", "600", "700", "800"],
  adjustFontFallback: false,
});

export { googleSans, urbanist };
