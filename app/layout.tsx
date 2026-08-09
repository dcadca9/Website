import type { Metadata } from "next";
import { headers } from "next/headers";
import { Barlow_Condensed, Inter } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const baseUrl = new URL(`${protocol}://${host}`);
  const socialImage = new URL("/og.png", baseUrl).toString();

  return {
    metadataBase: baseUrl,
    title: {
      default: "RBAPB | Basketball League",
      template: "%s | RBAPB",
    },
    description: "The official home of RBAPB basketball schedules, standings, statistics, rankings, teams, and league stories.",
    openGraph: {
      type: "website",
      siteName: "RBAPB",
      title: "RBAPB | The Court Is Ours.",
      description: "Follow every game, ranking, performance, and story across the RBAPB basketball league.",
      images: [{ url: socialImage, width: 1536, height: 1024, alt: "RBAPB — The Court Is Ours." }],
    },
    twitter: {
      card: "summary_large_image",
      title: "RBAPB | The Court Is Ours.",
      description: "The official home of RBAPB basketball.",
      images: [socialImage],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${barlowCondensed.variable}`}>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
