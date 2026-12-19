import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

/* next/font: fontlar derleme sırasında indirilir ve kendi sunucumuzdan servis edilir
   (harici istek yok, layout kayması yok). CSS'te --font-sans / --font-serif olarak kullanılır. */
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kitaplık Köşesi | Boş Rafları Kitaplarla Tamamlayın",
  description:
    "Ev, ofis, spor salonu ve kafe gibi mekânlardaki boş rafları; mekâna ve ziyaretçilere uygun seçilmiş kitaplarla dekore ediyoruz.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1f3d36",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
