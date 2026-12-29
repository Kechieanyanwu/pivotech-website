import localFont from "next/font/local";
import "./globals.css";
import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";

async function SanityPreviewConnection() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || !process.env.NEXT_PUBLIC_SANITY_DATASET) return null;
  return (await draftMode()).isEnabled ? <VisualEditing /> : null;
}

const newsreader = localFont({
  src: [
    { path: "./fonts/Newsreader[opsz,wght].ttf", weight: "300 600", style: "normal" },
    { path: "./fonts/Newsreader-Italic[opsz,wght].ttf", weight: "300 600", style: "italic" },
  ],
  variable: "--font-newsreader",
  display: "swap",
  // Only the private admin pages use it.
  preload: false,
});

const hankenGrotesk = localFont({
  src: "./fonts/HankenGrotesk[wght].ttf",
  weight: "400 700",
  variable: "--font-hanken-grotesk",
  display: "swap",
});

const title = "Pivotech: come and be inspired, and build something real";
const description =
  "Salons, build sessions and stories for curious and ambitious technologists and builders in London and Lagos.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://pivotech.io"),
  openGraph: {
    title,
    description,
    url: "https://pivotech.io",
    siteName: "Pivotech",
    locale: "en_GB",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      className={`${newsreader.variable} ${hankenGrotesk.variable}`}
    >
      <body className="antialiased">
        {children}
        <SanityPreviewConnection />
      </body>
    </html>
  );
}
