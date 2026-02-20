import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PicksAndShovels.ai — The Only Tool You Need for the AI Gold Rush",
  description:
    "Stop building AI tools. Start selling the infrastructure. Premium hand-forged shovels for the AI gold rush. Limited drop.",
  openGraph: {
    title: "PicksAndShovels.ai — The Only Tool You Need",
    description:
      "Premium hand-forged shovels for the AI gold rush. Limited drop. Only 200 left.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PicksAndShovels.ai — The Only Tool You Need",
    description:
      "Premium hand-forged shovels for the AI gold rush. Limited drop. Only 200 left.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
