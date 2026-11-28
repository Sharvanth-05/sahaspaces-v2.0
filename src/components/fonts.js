import { Google_Sans, Geist, Elms_Sans, BBH_Bogle, Stack_Sans_Text, Momo_Signature, Stack_Sans_Headline } from "next/font/google";
//headings
const bbhBoggle = BBH_Bogle({
  weight: "400",
});

const geist = Geist({
  weight:"400"
})

//alt for google font
const elmSans = Elms_Sans({
  weight: ["200", "400", "500", "600", "700"],
});

//default font
const googleSans = Google_Sans({
  weight: ["400", "500", "600", "700"],
});

//subfont for cursive
const momo = Momo_Signature({
    weight:"400"
})

//subfont for stack
const stackSansText = Stack_Sans_Text({
    weight:"400"
})

const stackSansHeadline = Stack_Sans_Headline({
    weight:"400"
})
  

export { bbhBoggle, elmSans, googleSans, momo, geist, stackSansText, stackSansHeadline};