export const SITE = {
  name: "Aurea",
  brandFull: "Aurea Joyas ADN",
  /** Nombre que aparece en correos al cliente */
  emailBrand: "Aurea Joyas ADN",
  contactEmail: "aureajoyasadn@gmail.com",
  tagline: "Leche materna y ADN",
  subtitle: "Joyas de leche materna y ADN en plata 925",
  manifesto: "Cada historia merece convertirse en un recuerdo para siempre.",
  whatsapp: "5493435001061",
  instagramHandle: "aurea.joyasadn",
  instagram: "https://www.instagram.com/aurea.joyasadn",
  currency: "ARS",
  /** Avisos internos cuando llega un pedido web */
  orderNotifyEmails: [
    "aureajoyasadn@gmail.com",
    "vfontanetto@gmail.com",
  ],
  transfer: {
    alias: "vale.fonta",
    cvu: "0000003100078490743361",
    holder: "Valentina Fontanetto Masset",
  },
} as const;

/** URL pública de producción (fallback si falta env en Render) */
export const PRODUCTION_BASE_URL = "https://www.aureajoyas.com.ar";

export function getBaseUrl() {
  const fromEnv = (
    process.env.NEXT_PUBLIC_BASE_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    ""
  ).trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  if (process.env.NODE_ENV === "production") {
    return PRODUCTION_BASE_URL;
  }
  return "http://localhost:3000";
}

/** Logo limpio para correos (CDN; evita cold start de Render). */
export function getEmailLogoUrl() {
  return "https://cdn.jsdelivr.net/gh/diazdiegok/Aurea@dcb549a53c83628591dd6ec7ecb9b4c4da62dad1/public/email-logo.png";
}
