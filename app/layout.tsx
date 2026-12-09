import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { academy } from "@/lib/academy";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(academy.canonicalUrl),
  title: { default: "7 Days Academy | Coaching & Study Hall in Khammam", template: "%s | 7 Days Academy" },
  description: "7 Days Academy in Khammam offers preparation support for SI, Police Constable and Groups examinations, along with a study hall and offline digital library.",
  alternates: { canonical: "/" },
  openGraph: { title: "7 Days Academy | Khammam", description: "A focused coaching and study-hall institution in Khammam, Telangana.", url: "/", siteName: "7 Days Academy", locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title: "7 Days Academy | Khammam", description: "A focused coaching and study-hall institution in Khammam, Telangana." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${inter.variable} ${manrope.variable}`}>{children}</body></html>;
}
