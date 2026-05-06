import type { Metadata } from "next";
import { DM_Sans, Great_Vibes } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-inter", // mapping to existing --font-inter classes
  subsets: ["latin"],
});

const scriptFont = Great_Vibes({
  weight: "400",
  variable: "--font-script",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "K Point | Professional Psychology Practice in Chennai",
  description: "K Point is a premier psychology practice in Chennai providing professional individual, couples, and career counseling services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${scriptFont.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-inter text-[#2C2C2C] bg-[#FAF7F2]">{children}</body>
    </html>
  );
}
