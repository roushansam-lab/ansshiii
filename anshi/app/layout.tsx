import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/config/site";
import Providers from "@/components/providers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#F8F4ED" };
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Bridal, Celebrity & Party Makeup Artist`, template: `%s | ${site.name}` },
  description: `${site.name}: luxury editorial makeup artistry for brides, celebrities and special occasions.`,
  alternates: { canonical: "/" },
  openGraph: { title: site.name, description: site.tagline, url: "/", siteName: site.name, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = { "@context": "https://schema.org", "@type": "HealthAndBeautyBusiness", name: site.name, url: site.url, description: site.tagline, ...(site.instagramUrl && { sameAs: [site.instagramUrl] }), ...(site.location && { address: site.location }) };
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital@1&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Manrope:wght@300;400;500;600&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </head>
      <body>
        <a href="#main" className="sr-only z-[80] bg-accent px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
        </Providers>
      </body>
    </html>
  );
}
