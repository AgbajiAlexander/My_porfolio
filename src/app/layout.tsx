import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alexander Agbaji | AI/ML & Software Developer",
  description:
    "Portfolio of Alexander Agbaji — AI/ML and Full-Stack Software Developer building LLM-powered applications in Python, TypeScript, and Go. Based in Abuja, Nigeria.",
  keywords: [
    "Alexander Agbaji",
    "AI Developer",
    "Software Developer",
    "Python",
    "TypeScript",
    "Go",
    "Next.js",
    "LLM",
    "Abuja Nigeria",
  ],
  openGraph: {
    title: "Alexander Agbaji | AI/ML & Software Developer",
    description:
      "Building and deploying LLM-powered applications in Python, TypeScript, and Go.",
    type: "website",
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
