import type { Metadata } from "next";
import { Nunito, DM_Sans } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-nunito",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Green Curve Landscape & Renovation — Brampton & GTA",
  description:
    "Green Curve transforms outdoor spaces across Brampton, Mississauga, and the GTA. Fencing, interlocking stone, pergola construction, deck building, and full backyard renovations. 4.7 stars across 52 Google reviews.",
  openGraph: {
    title: "Green Curve Landscape & Renovation — Brampton & GTA",
    description:
      "Fencing, interlocking, pergolas, decks & full backyard renovations. Serving Brampton, Mississauga & the GTA. 4.7★/52 reviews.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEQBWyKGfCb1vaCjPruyoJQmZxRZb8bcTjO4rs2Xosuu9bk_BCPrhr-zor6OQnxfWqA5XVYDbAEnEO6-Q8_8fZ8QwjcUIaBThfPm5ZSHXD2Qps6uVgD3V40GmrBa64j4ybIR0xSEQ=w800-h600-k-no",
        width: 800,
        height: 600,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${dmSans.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
