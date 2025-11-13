import "./globals.css";
import type { Metadata } from "next";
import { Bebas_Neue, League_Spartan, Montserrat } from "next/font/google";

// Display (HEADLINES / NAV) — bold, condensed, Persona energy
export const display = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

// Accent / Secondary Display — geometric, punchy
export const accent = League_Spartan({
  subsets: ["latin"],
  variable: "--font-accent",
  weight: ["600", "700", "800"], // use 800 for max punch
  display: "swap",
});

// Body copy — neutral, pairs great with the displays
export const body = Montserrat({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Your Portfolio",
  description: "Persona-style portfolio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${accent.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
