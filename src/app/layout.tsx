import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LayoutProviders } from "@/components/layout-providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dapur Bu De",
  description: "Nastar premium rumahan – manis, lembut, dan penuh cinta.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LayoutProviders>
          {children}
        </LayoutProviders>
      </body>
    </html>
  );
}