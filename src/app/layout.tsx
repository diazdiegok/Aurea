import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Syne } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { HomeSplash } from "@/components/HomeSplash";
import { ChristmasSnow } from "@/components/ChristmasSnow";
import { SiteThemeProvider } from "@/context/SiteThemeContext";
import { getSiteSettings } from "@/lib/site-settings";
import { SEO, organizationJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { SITE, getBaseUrl } from "@/lib/config";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const display = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

// El estilo (Navidad sí/no) se lee de la base en cada visita.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: SEO.defaultTitle,
  description: SEO.defaultDescription,
  keywords: [...SEO.keywords],
  applicationName: SITE.name,
  authors: [{ name: SITE.brandFull }],
  creator: SITE.brandFull,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: SITE.brandFull,
    title: SEO.defaultTitle,
    description: SEO.defaultDescription,
    url: "/",
    images: [{ url: "/logo.webp", alt: "Aurea - Joyas de leche materna y ADN" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.defaultTitle,
    description: SEO.defaultDescription,
    images: ["/logo.webp"],
  },
  other: {
    "supported-color-schemes": "light",
  },
};

export const viewport = {
  themeColor: "#f7f1ea",
  colorScheme: "only light",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { christmasMode } = await getSiteSettings();

  return (
    <html
      lang="es-AR"
      className={`${serif.variable} ${sans.variable} ${display.variable} h-full`}
      style={{ colorScheme: "only light", backgroundColor: "#f7f1ea" }}
    >
      <body className="flex min-h-full flex-col bg-[#f7f1ea] font-sans text-[#4a3b30] antialiased">
        <JsonLd data={organizationJsonLd()} />
        <SiteThemeProvider christmas={christmasMode}>
          <CartProvider>
            <Header />
            {children}
            <Footer />
            <CartDrawer />
            {christmasMode && <ChristmasSnow />}
            <HomeSplash />
          </CartProvider>
        </SiteThemeProvider>
      </body>
    </html>
  );
}
