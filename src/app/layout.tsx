import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Source_Sans_3 } from "next/font/google";



export const metadata: Metadata = {
  title: 'ManiQ Lounge: Premier Nail Salon & Artistry in [City]',
  description: 'Experience fast, friendly mani-pedi, intricate nail art, and luxurious spa pedicures at ManiQ Lounge. Relax, refresh, and reveal your nail best.',
  keywords: ["nail salon [City], mani-pedi, nail art, spa pedicure, gel manicure, acrylic nails, last-minute nails, beauty lounge"],
  openGraph: {
    "title": "ManiQ Lounge: Premier Nail Salon & Artistry",
    "description": "Experience fast, friendly mani-pedi, intricate nail art, and luxurious spa pedicures at ManiQ Lounge. Relax, refresh, and reveal your nail best.",
    "url": "https://www.maniqlounge.com",
    "siteName": "ManiQ Lounge",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/empty-cold-season-ski-resorts_482257-76518.jpg",
        "alt": "Inviting interior of ManiQ Lounge"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "ManiQ Lounge: Premier Nail Salon & Artistry",
    "description": "Experience fast, friendly mani-pedi, intricate nail art, and luxurious spa pedicures at ManiQ Lounge. Relax, refresh, and reveal your nail best.",
    "images": [
      "http://img.b2bpic.net/free-photo/empty-cold-season-ski-resorts_482257-76518.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans-3",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${sourceSans3.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
