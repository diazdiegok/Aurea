import { SITE, getBaseUrl } from "@/lib/config";

export const SEO = {
  defaultTitle:
    "Joyas de leche materna y ADN en plata 925 | Aurea - Paraná, Entre Ríos",
  defaultDescription:
    "Joyas de leche materna personalizadas en plata 925, con cabello, cordón umbilical o cenizas. Hechas artesanalmente en Paraná, Entre Ríos. Envíos a todo Argentina.",
  keywords: [
    "joyas de leche materna",
    "joyas con leche materna",
    "joyas de lactancia materna",
    "dije de leche materna",
    "anillo de leche materna",
    "joyas con cabello de bebé",
    "joyas con cordón umbilical",
    "joyas con cenizas",
    "joyas ADN",
    "joyas personalizadas en plata 925",
    "joyas de leche materna Paraná",
    "joyas de leche materna Argentina",
    "Aurea Joyas ADN",
  ],
} as const;

/** Datos estructurados (schema.org) de la marca, para Google. */
export function organizationJsonLd() {
  const base = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "JewelryStore",
        "@id": `${base}/#negocio`,
        name: SITE.brandFull,
        alternateName: "Aurea",
        url: base,
        logo: `${base}/logo.webp`,
        image: `${base}/logo.webp`,
        description: SEO.defaultDescription,
        email: SITE.contactEmail,
        telephone: `+${SITE.whatsapp}`,
        priceRange: "$$",
        currenciesAccepted: "ARS",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Paraná",
          addressRegion: "Entre Ríos",
          addressCountry: "AR",
        },
        areaServed: { "@type": "Country", name: "Argentina" },
        sameAs: [SITE.instagram],
        knowsAbout: [
          "joyas de leche materna",
          "joyas con ADN",
          "joyas con cenizas de cremación",
          "joyería artesanal en plata 925",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#sitio`,
        url: base,
        name: SITE.brandFull,
        inLanguage: "es-AR",
        publisher: { "@id": `${base}/#negocio` },
      },
    ],
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
