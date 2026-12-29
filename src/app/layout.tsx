import type { Metadata } from "next";
import {
  Anton,
  Caveat_Brush,
  JetBrains_Mono,
  Bricolage_Grotesque,
  Inter_Tight,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/shared/providers/SmoothScrollProvider";
import { ThemeProvider } from "@/shared/providers/ThemeProvider";
import { buildThemeInitScript } from "@/domain/theme";

const displayFont = Bricolage_Grotesque({
  variable: "--font-display-face",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const bodyFont = Inter_Tight({
  variable: "--font-body-face",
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

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const caveatBrush = Caveat_Brush({
  variable: "--font-caveat-brush",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vickylabs.vercel.app"),
  title: "Vicky Mosafan | Product Engineer & AI Systems",
  description:
    "Product Engineer yang bangun produk digital production-grade: full-stack yang kuat, workflow AI yang disiplin - Craftrig untuk orkestrasi & verifikasi, MotionCraft untuk arah desain.",
  keywords: [
    "M. Vicky Mosafan",
    "Product Engineer",
    "AI Systems Engineer",
    "Craftrig MCP",
    "MCP Server Developer",
    "Next.js",
    "NestJS",
    "TypeScript",
    "PostgreSQL",
    "Prisma",
    "Rust",
    "Kotlin",
    "Kora Android",
    "Craftrig MCP",
    "BuildFlow ERP",
    "Hybrid RAG",
  ],
  openGraph: {
    title: "Vicky Mosafan | Product Engineer & AI Systems",
    description:
      "Produk digital production-grade, sistem AI, dan workflow engineering yang bisa dicek, bukan cuma diklaim.",
    url: "/",
    siteName: "Vicky Mosafan",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vicky Mosafan | Product Engineer & AI Systems",
    description:
      "Produk digital production-grade, sistem AI, dan workflow engineering yang bisa dicek, bukan cuma diklaim.",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-theme="dark"
      suppressHydrationWarning
      className={`${displayFont.variable} ${bodyFont.variable} ${jetbrainsMono.variable} ${anton.variable} ${caveatBrush.variable}`}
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
          Langsung ke konten utama
        </a>
        <ThemeProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
