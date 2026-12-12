import { BASE } from "@/lib/base";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource-variable/jost";
import "@fontsource-variable/jetbrains-mono";
import "./atlas.css";
import { SiteHeader, BottomTabs } from "@/components/nav";
import { ServiceWorker } from "@/components/service-worker";
import { AppData } from "@/lib/data/provider";

export const metadata: Metadata = {
  title: { default: "Engram: learn NeuroAI from scratch", template: "%s | Engram" },
  description:
    "A free, day-by-day course that takes you from mathematics to independent NeuroAI research: neuroscience, machine learning and deep learning with interactive figures, code in the browser, weekly papers and a research lab.",
  applicationName: "Engram",
  appleWebApp: { capable: true, title: "Engram", statusBarStyle: "default" },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: `${BASE}/icons/favicon-32.png`, sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: `${BASE}/icons/apple-touch-icon.png`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1627" },
  ],
};

// Applies the saved theme before paint, so there is no flash.
const themeScript = `try{var t=localStorage.getItem('engram-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
        <AppData />
        <SiteHeader />
        <main className="pb-24 md:pb-10">{children}</main>
        <BottomTabs />
        <ServiceWorker />
      </body>
    </html>
  );
}
