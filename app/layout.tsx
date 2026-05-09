import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/Manrope/Manrope-VariableFont_wght.ttf",
  variable: "--font-manrope",
  display: "swap",
});

const notoSerif = localFont({
  src: "./fonts/Noto_Serif/NotoSerif-VariableFont_wdth,wght.ttf",
  variable: "--font-noto-serif",
  display: "swap",
});

const meaCulpa = localFont({
  src: "./fonts/MeaCulpa-Regular.ttf",
  variable: "--font-mea-culpa",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Rungsang",
    template: "%s | Rungsang",
  },
  description:
    "Luxury couture storefront for ready-to-wear and bespoke design, shaped with editorial calm and atelier detail.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${notoSerif.variable} ${meaCulpa.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
