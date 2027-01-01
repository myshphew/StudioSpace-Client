import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/providers";
import { PAGE_COLOR, THEME_SCRIPT } from "@/lib/theme";

const satoshi = localFont({
  src: [
    { path: "./fonts/satoshi-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/satoshi-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/satoshi-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "StudioSpace — Spaces for ideas. Built by creators.",
    template: "%s — StudioSpace",
  },
  description:
    "StudioSpace connects creators with inspiring spaces to bring their ideas to life. Discover photography studios, film stages, podcast rooms, music suites and creative workspaces — all in one place.",
  openGraph: {
    type: "website",
    siteName: "StudioSpace",
    title: "StudioSpace — Spaces for ideas. Built by creators.",
    description:
      "A peer-to-peer marketplace connecting creative people with inspiring, bookable production spaces.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: PAGE_COLOR.light },
    { media: "(prefers-color-scheme: dark)", color: PAGE_COLOR.dark },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      // The script below sets the theme before React starts.
      suppressHydrationWarning
      className={`${satoshi.variable} ${instrumentSans.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body suppressHydrationWarning className="min-h-dvh bg-page text-ink">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
