import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import type { ReactNode } from "react";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-jost",
});

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: projects[0].ground,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={jost.variable}>
      <body>{children}</body>
    </html>
  );
}
