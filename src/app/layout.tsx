import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

const description =
  "Akshaykumar Gunari writes Linux kernel drivers for data center switches at HPE Juniper Networks. Work, projects, research papers and contact details.";

export const metadata: Metadata = {
  metadataBase: new URL("https://akshaykumar-gunari.github.io"),
  title: "Akshaykumar Gunari",
  description,
  authors: [{ name: "Akshaykumar Gunari" }],
  alternates: { canonical: "/ak-portfolio/" },
  openGraph: {
    title: "Akshaykumar Gunari, Linux kernel engineer",
    description,
    type: "website",
    url: "/ak-portfolio/",
  },
  twitter: { card: "summary_large_image" },
};

const setTheme = `try{const t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch{}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
