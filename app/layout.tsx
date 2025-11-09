import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ascii Trap generator",
  description:
    "Convierte videos en arte ASCII en tiempo real usando React y TypeScript.",
  keywords: [
    "ascii",
    "ascii art",
    "video to ascii",
    "ascii video",
    "ascii generator",
    "react ascii",
    "ascii trap",
    "trap",
    "trap music",
    "retro",
    "pixel art",
    "canvas api",
    "duki",
  ],
  openGraph: {
    title: "Ascii Trap generator",
    description:
      "Convierte videos en arte ASCII en tiempo real usando React y TypeScript.",
    siteName: "react-ascii-transform",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ascii Trap generator",
    description:
      "Convierte videos en arte ASCII en tiempo real usando React y TypeScript.",
  },
  metadataBase: new URL("http://localhost:3000"),
  applicationName: "react-ascii-transform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
