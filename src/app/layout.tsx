import type { Metadata, Viewport } from "next";
import "./globals.css";
import NebulaBackground from "@/components/NebulaBackground";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PromptBar from "@/components/PromptBar";
import CartProvider from "@/components/CartProvider";

export const metadata: Metadata = {
  title: "HOUNDZWORLD | ONLYROUGH presents",
  description: "Staging build.",
  // Staging must never be indexed. Remove this at launch (Phase 4).
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0b0507",
  width: "device-width",
  initialScale: 1,
};

// Restores the visitor's "simple view" choice before first paint.
const initScript = `try{var s=localStorage.getItem('hw-simple');if(s==='true')document.documentElement.dataset.simple='true';}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
        <link rel="preload" href="/fonts/roboto-var.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/silkscreen.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <NebulaBackground />
        <div className="vignette" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        <CartProvider>
          <SiteHeader />
          <main id="main">{children}</main>
        </CartProvider>
        <SiteFooter />
        <PromptBar />
      </body>
    </html>
  );
}
