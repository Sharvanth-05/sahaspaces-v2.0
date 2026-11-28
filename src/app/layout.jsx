import { googleSans } from "@/components/fonts";
import "./globals.css";
import Header from "@/components/ui/Header";

export const metadata = {
  title: "Saha Spaces",
  description: "An Interior Designing Startup",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${googleSans.className} bg-white md:bg-[url('/images/background.png')] bg-center bg-cover bg-fixed md:bg-cover md:bg-center md:bg-fixed antialiased`}>
        <Header />
          {children}
      </body>
    </html>
  );
}
