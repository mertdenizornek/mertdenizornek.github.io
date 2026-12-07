import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mertdenizornek.github.io";
const title = "Mert Deniz Örnek Portfolio";
const description = "Game design portfolio featuring independent games, publisher work, and rapid prototypes.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  icons: {
    icon: [{ url: "/anil-atli-favicon.png", type: "image/png", sizes: "128x128" }],
    shortcut: "/anil-atli-favicon.png",
    apple: [{ url: "/anil-atli-favicon.png", type: "image/png", sizes: "128x128" }],
  },
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/og-mert-deniz-ornek.jpg", width: 1672, height: 941, alt: "Mert Deniz Örnek — Game Designer portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-mert-deniz-ornek.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
