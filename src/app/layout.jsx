import { googleSans } from "@/components/fonts";
import "./globals.css";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import { Analytics } from "@vercel/analytics/next"


export const metadata = {
  title: "Saha Spaces",
  description: "An Interior Designing Startup",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${googleSans.className} bg-neutral-950 text-white antialiased overflow-x-clip`}>
        <Header />
        <Analytics />
        {children}
        <Footer />
      </body>
    </html>
  );
}
