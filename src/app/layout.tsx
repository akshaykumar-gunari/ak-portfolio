import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const description =
  "Akshaykumar Gunari builds Linux kernel drivers and SONiC for data center switches at HPE Juniper Networks. Experience, projects, research papers and contact details.";

export const metadata: Metadata = {
  metadataBase: new URL("https://akshaykumar-gunari.github.io"),
  title: "Akshaykumar Gunari | Explore with AK",
  description,
  authors: [{ name: "Akshaykumar Gunari" }],
  alternates: { canonical: "/ak-portfolio/" },
  openGraph: {
    title: "Akshaykumar Gunari, systems software engineer",
    description,
    type: "website",
    url: "/ak-portfolio/",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d0e15" },
    { media: "(prefers-color-scheme: light)", color: "#f7f9fc" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable} antialiased`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
