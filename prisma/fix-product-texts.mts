/**
 * Ajusta nombres y descripciones de productos puntuales.
 * Idempotente y seguro: solo toca un producto si todavía tiene el texto
 * anterior, así nunca pisa lo que editaste después desde el admin.
 */
import { createDb } from "./create-db";

const { db, pool } = createDb();

type Fix = {
  id: string;
  /** Solo se aplica si el nombre actual coincide (null = no importa). */
  fromName: string | null;
  /** Solo se aplica si la descripción actual coincide (null = no importa). */
  fromDescription: string | null;
  name?: string;
  description?: string;
};

const FIXES: Fix[] = [
  {
    id: "cmxmd2yfh000985dlls531fh6",
    fromName: "Joya con leche materna , cabello y detalles en color dorado",
    fromDescription: null,
    name: "Dije gota con árbol de la vida y detalles dorados",
    description:
      "Dije gota en plata 925 con leche materna y un árbol de la vida hecho con cabello, con detalles en dorado en la copa. Pieza personalizada, hecha a pedido.",
  },
  {
    id: "cmxmd2b49000785dl1jazm8ek",
    fromName: "Joya con leche materna, cabello y cordón",
    fromDescription: "",
    name: "Dije gota con corazón de cabello",
    description:
      "Dije gota en plata 925 con leche materna y un corazón dibujado con cabello. Pieza personalizada, hecha a pedido.",
  },
  {
    id: "cmxmcyrf6000385dlgpfc3jpq",
    fromName: "Joya con leche materna, cabello y cordón",
    fromDescription: "Joya con diseño de árbol de la vida.",
    name: "Dije gota con árbol de la vida e inicial",
    description:
      "Dije gota en plata 925 con leche materna, árbol de la vida y la inicial que elijas. Pieza personalizada, hecha a pedido.",
  },
  {
    id: "cmxmctteq000185dl9nuqwr3d",
    fromName: "Joya con cabello y flores",
    fromDescription: "Joya con fondo blanco, cabello y flores.",
    name: "Dije gota con corazón de cabello y cadena",
    description:
      "Dije gota en plata 925 con fondo de leche materna y un corazón hecho con cabello, con cadena. Pieza personalizada, hecha a pedido.",
  },
  {
    id: "cmxmciwfn000579k4wk87hbvt",
    fromName: "Anillo con inicial con cordón umbilical",
    fromDescription:
      "Anillo de plata con leche materna y la inicial que elijas, para llevar siempre con vos.",
    name: "Anillo con inicial personalizada",
    description:
      "Anillo de plata 925 con la inicial que elijas sobre leche materna, cordón umbilical u otro recuerdo, para llevar siempre con vos.",
  },
  {
    id: "cmxmciw5t000479k4h0pkfmw3",
    fromName: "Dije gota de leche materna con cabello",
    fromDescription: null,
    name: "Dije gota pequeño con cabello",
    description:
      "Dije gota pequeño en plata 925 con leche materna y un detalle de cabello, personalizado a tu gusto.",
  },
  {
    id: "cmxmcivvv000379k4lba1yv0u",
    fromName: "Dije lingote con leche y cabello",
    fromDescription: null,
    name: "Dije lingote con leche materna",
    description:
      "Dije lingote en plata 925 con leche materna. Elegante, simple y lleno de significado.",
  },
  {
    id: "cmxmcivc6000179k4avpixywu",
    fromName: "Dije corazón con leche materna y pelito",
    fromDescription: null,
    name: "Dije corazón con leche materna y cabello",
    description:
      "Dije corazón en plata 925 con leche materna y un detalle de cabello, un diseño único para tu historia.",
  },
  {
    id: "cmuzh7vz300015ichl2x34uwo",
    fromName: null,
    fromDescription: "",
    description:
      "Perla con leche materna en plata 925, una forma delicada de conservar tu lactancia para siempre. Consultanos por tamaños y terminaciones.",
  },
  {
    id: "cmuzh9glv00055ich0nxnfdb1",
    fromName: null,
    fromDescription: "Tamaño: 11mml 😍",
    description: "Charms para colgante o pulsera. Tamaño: 11 mm.",
  },
  {
    id: "cmuzh8prq00035ich0c4pqztb",
    fromName: "Charms corazón con cadena incluído",
    fromDescription: "Tamaño: 11mml ♥️",
    name: "Charm corazón con cadena incluida",
    description: "Charm corazón en plata 925 con cadena incluida. Tamaño: 11 mm.",
  },
];

async function main() {
  let changed = 0;
  for (const fix of FIXES) {
    const product = await db.product.findUnique({ where: { id: fix.id } });
    if (!product) continue;
    if (fix.fromName !== null && product.name !== fix.fromName) continue;
    if (fix.fromDescription !== null && product.description !== fix.fromDescription) continue;

    const data: { name?: string; description?: string } = {};
    if (fix.name && fix.name !== product.name) data.name = fix.name;
    if (fix.description && fix.description !== product.description) {
      data.description = fix.description;
    }
    if (!Object.keys(data).length) continue;

    await db.product.update({ where: { id: fix.id }, data });
    changed += 1;
    console.log(`OK ${fix.name ?? product.name}`);
  }
  console.log(changed ? `Textos actualizados: ${changed}` : "Textos de productos al día.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
    await pool.end();
  });
