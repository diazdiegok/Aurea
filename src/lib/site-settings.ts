import { db } from "@/lib/db";

export type SiteSettingsData = {
  /** Estilo navideño (barra festiva, luces, nieve, colores rojo/verde). */
  christmasMode: boolean;
};

const DEFAULTS: SiteSettingsData = { christmasMode: true };

/** Nunca lanza: si la base no responde, se mantiene el estilo por defecto. */
export async function getSiteSettings(): Promise<SiteSettingsData> {
  try {
    const row = await db.siteSettings.findUnique({ where: { id: "site" } });
    if (!row) return { ...DEFAULTS };
    return { christmasMode: row.christmasMode };
  } catch {
    return { ...DEFAULTS };
  }
}

export async function setChristmasMode(
  christmasMode: boolean
): Promise<SiteSettingsData> {
  const row = await db.siteSettings.upsert({
    where: { id: "site" },
    create: { id: "site", christmasMode },
    update: { christmasMode },
  });
  return { christmasMode: row.christmasMode };
}
