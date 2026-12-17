import type { Metadata } from "next";
import {
  Chakra_Petch,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/shared/providers/SmoothScrollProvider";
import { ThemeProvider } from "@/shared/providers/ThemeProvider";
import { buildThemeInitScript } from "@/domain/theme";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const chakraPetch = Chakra_Petch({
  variable: "--font-chakra-petch",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vickylabs.vercel.app"),
  title: "M. Vicky Mosafan | Full-Stack Developer & AI-Augmented Engineer",
  description:
    "Full-Stack Developer (Next.js, NestJS/Express, TypeScript, Prisma, PostgreSQL, Redis, Kotlin, Rust) pairing classic software fundamentals with Craftrig MCP (40 tools, 88/88 tests) across 21 shipped projects, 2 peer-reviewed papers, 1 registered IP copyright (HAKI / DJKI), and 22 verified credentials.",
  keywords: [
    "M. Vicky Mosafan",
    "Full-Stack Developer",
    "AI-Augmented Software Engineering",
    "Craftrig MCP",
    "MCP Server Developer",
    "Next.js",
    "NestJS",
    "TypeScript",
    "PostgreSQL",
    "Prisma",
    "Rust",
    "Kotlin",
    "MQL5 Expert Advisor Developer",
    "BuildFlow ERP",
    "NexaPip Marketplace",
    "Arven Luxury E-Commerce",
    "Hybrid RAG",
  ],
  openGraph: {
    title: "M. Vicky Mosafan | Full-Stack Developer & AI-Augmented Engineer",
    description:
      "Classic software fundamentals paired with Craftrig MCP (40 tools, 88/88 tests): 21 shipped projects, 2 peer-reviewed publications, 1 registered IP copyright (HAKI / DJKI), 11 MQL5 products (5.0/5.0), and 22 verified credentials.",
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
      data-theme="dark"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${chakraPetch.variable}`}
    >
      <head>
        <meta name="color-scheme" content="dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: buildThemeInitScript(),
          }}
        />
      </head>
      <body className="antialiased bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
        <a
          href="#main-content"
          className="pointer-events-none fixed top-4 left-4 z-100 -translate-y-28 rounded-full bg-primary px-4 py-2.5 font-mono text-xs font-semibold text-primary-foreground opacity-0 transition-transform focus:pointer-events-auto focus:translate-y-0 focus:opacity-100"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
