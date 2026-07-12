import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://faisalkhan.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Faisal Khan — Senior Software Engineer",
  description:
    "Faisal Khan is a Senior Full-Stack Software Engineer specializing in React, Next.js, Vue.js and Node.js — building real-time platforms, AI interfaces and data-driven dashboards.",
  keywords: [
    "Faisal Khan",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Vue.js Developer",
    "Node.js Engineer",
    "Software Engineer Peshawar",
    "MERN Stack",
    "PERN Stack",
  ],
  authors: [{ name: "Faisal Khan" }],
  creator: "Faisal Khan",
  openGraph: {
    title: "Faisal Khan — Senior Software Engineer",
    description:
      "Full-stack engineer for real-time, AI-driven web products. 6 years across React, Next.js, Vue.js and Node.js.",
    url: siteUrl,
    siteName: "Faisal Khan",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Faisal Khan — Senior Software Engineer",
    description:
      "Full-stack engineer for real-time, AI-driven web products. 6 years across React, Next.js, Vue.js and Node.js.",
  },
  icons: {
    icon: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#050b14",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <div className="bg-fixed" aria-hidden="true" />
        <div className="grid-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
