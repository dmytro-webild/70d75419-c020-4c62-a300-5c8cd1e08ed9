import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Libre_Baskerville } from "next/font/google";



export const metadata: Metadata = {
  title: 'Bonanno Executive | Elite Personal Assistant Service in Italy',
  description: 'Elite personal assistant service in Italy for high-net-worth individuals and businesses. Specializing in legal, real estate, transport, documentation, and concierge services with absolute discretion and professionalism.',
  keywords: ["elite personal assistant, Italy, assistente personale d'élite, legal assistance Italy, real estate Italy, luxury transport Italy, concierge service Italy, high-net-worth services, Bonanno Executive"],
  openGraph: {
    "title": "Bonanno Executive | Elite Personal Assistant Service in Italy",
    "description": "Elite personal assistant service in Italy for high-net-worth individuals and businesses. Specializing in legal, real estate, transport, documentation, and concierge services.",
    "url": "https://www.bonannoexecutive.com",
    "siteName": "Bonanno Executive",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661580.jpg",
        "alt": "Luxury Italian villa at sunset"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Bonanno Executive | Elite Personal Assistant Service in Italy",
    "description": "Elite personal assistant service in Italy for high-net-worth individuals and businesses. Specializing in legal, real estate, transport, documentation, and concierge services.",
    "images": [
      "http://img.b2bpic.net/free-photo/hotel-receptionist-work_23-2149661580.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});
const inter = Inter({
  variable: "--font-inter",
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
        <body className={`${libreBaskerville.variable} ${inter.variable} antialiased`}>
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
