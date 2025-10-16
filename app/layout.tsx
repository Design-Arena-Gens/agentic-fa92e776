import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex"
});

export const metadata: Metadata = {
  title: "Battle Against Limits Goku (Kaioken) – Dokkan Card Compendium",
  description:
    "Comprehensive breakdown of the Dokkan Battle card “Battle Against Limits Goku (Kaioken)” with release history, awakenings, stats, skills, links, categories, and more."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={plexSans.variable}>
      <body>{children}</body>
    </html>
  );
}
