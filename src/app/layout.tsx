import type { Metadata } from "next";
import { Manrope, DM_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider, SiteFooter, SiteHeader } from "@/components/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "RCOM | Solutions professionnelles", template: "%s | RCOM" },
  description: "Équipements et solutions professionnelles en informatique, réseaux, sécurité, énergie, climatisation et aménagement de bureaux.",
  applicationName: "RCOM",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${manrope.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><CartProvider><SiteHeader />{children}<SiteFooter /></CartProvider></body>
    </html>
  );
}
