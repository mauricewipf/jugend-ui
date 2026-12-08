import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";

import { getSiteUrl } from "@/lib/site-url";
import "@fontsource/opendyslexic/400.css";
import "@fontsource/opendyslexic/700.css";
import "@fontsource/opendyslexic/400-italic.css";
import "@fontsource/opendyslexic/700-italic.css";
import "./globals.css";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "Jugend UI",
  description:
    "Art Nouveau / Jugendstil UI components. Free. Open Source. Copy-paste shadcn/ui components with decorative SVG frames.",
  openGraph: {
    title: "Jugend UI — Art Nouveau / Jugendstil UI for React & shadcn/ui",
    description:
      "Whiplash curves, botanical inline-SVG frames, and seasonal Light & Dark palettes built on shadcn/ui. Free & Open Source.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "jugend-ui — Art Nouveau / Jugendstil UI components built on shadcn/ui",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jugend UI — Art Nouveau / Jugendstil UI for React & shadcn/ui",
    description:
      "Whiplash curves, botanical inline-SVG frames, and seasonal Light & Dark palettes built on shadcn/ui. Free & Open Source.",
    images: ["/og-image.png"],
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var m=localStorage.getItem("jugend-mode");var dark=m==="dark"||(!m&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",dark);var t=localStorage.getItem("jugend-theme");if(t==="spring"||t==="summer"||t==="autumn"||t==="winter"){document.documentElement.setAttribute("data-jugend-theme",t);}}catch(e){}})();`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
