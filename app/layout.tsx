import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Vojin Krstić - Frontend / Full-Stack Developer",
  description:
    "Portfolio of Vojin Krstić, a frontend / full-stack developer from Belgrade with 4 years of experience in React, Next.js, TypeScript and Node.js, and co-founder of Web Majstori.",
  authors: [{ name: "Vojin Krstić", url: "https://github.com/VojinKrstic" }],
  openGraph: {
    title: "Vojin Krstić - Frontend / Full-Stack Developer",
    description:
      "React, Next.js, TypeScript and Node.js developer from Belgrade. Co-founder of Web Majstori.",
    url: "https://vojin-portfolio.vercel.app",
    siteName: "Vojin Krstić",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${mono.variable} ${body.variable}`}
    >
      <body className="font-body antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
