import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Bear Brothers Holdings LLC | Arizona Real Estate",
    template: "%s | Bear Brothers Holdings",
  },
  description:
    "Your trusted partner in Arizona mountain real estate. Browse our selection of homes, cabins, and land in Payson, Show Low, Pinetop, and surrounding areas.",
  keywords: [
    "Arizona real estate",
    "mountain homes",
    "Payson homes",
    "Show Low real estate",
    "Pinetop cabins",
    "Arizona mountain property",
  ],
  authors: [{ name: "Bear Brothers Holdings LLC" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Bear Brothers Holdings LLC",
    title: "Bear Brothers Holdings LLC | Arizona Real Estate",
    description:
      "Your trusted partner in Arizona mountain real estate. Browse our selection of homes, cabins, and land.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
