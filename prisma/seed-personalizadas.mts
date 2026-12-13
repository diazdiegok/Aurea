/**
 * Crea la categoría "Joyas personalizadas" y sus productos de ejemplo
 * (fotos de clientas). Idempotente: se puede correr en cada arranque y
 * nunca pisa productos existentes (se identifican por foto) y se ejecuta una sola vez:
 * al terminar marca la categoría con order = 1, así no reaparecen si después los borrás.
 * Precio 0 = "Consultar precio" en la tienda; se edita desde el admin.
 */
import { createDb } from "./create-db";

const { db, pool } = createDb();

const CATEGORY = "Joyas personalizadas";

const PRODUCTS = [
  {
    name: "Dije Corazón de Leche Materna",
    description:
      "Dije de corazón en plata con tu leche materna, elaborado artesanalmente y a pedido.",
    image: "dije-corazon-leche",
    featured: true,
  },
  {
    name: "Dije Corazón con Leche Materna y Pelito",
    description:
      "Corazón en plata con leche materna y un detalle de cabello, un diseño único para tu historia.",
    image: "dije-corazon-pelito",
  },
  {
    name: "Dije Redondo con Corazón",
    description:
      "Dije redondo en plata con leche materna y un corazón hecho con cabello de tu bebé.",
    image: "dije-redondo-corazon",
  },
  {
    name: "Dije Rectangular de Leche Materna",
    description:
      "Dije rectangular en plata con leche materna. Elegante, simple y lleno de significado.",
    image: "dije-rectangular",
  },
  {
    name: "Dije Gota de Leche Materna",
    description:
      "Dije en forma de gota en plata, hecho con leche materna y personalizado a tu gusto.",
    image: "dije-gota",
  },
  {
    name: "Anillo con Inicial y Leche Materna",
    description:
      "Anillo de plata con leche materna y la inicial que elijas, para llevar siempre con vos.",
    image: "anillo-inicial",
  },
  {
    name: "Dije de Corazón Regalo del Corazón",
    description:
      "Un regalo cargado de significado: dije de corazón en plata con leche materna.",
    image: "regalo-corazon",
  },
  {
    name: "Dije de Lactancia Materna",
    description:
      "El regalo más esperado: un dije de lactancia materna donde cada gota cuenta.",
    image: "feliz-dia-mama",
  },
  {
    name: "Charm con Joya de Leche Materna",
    description:
      "Joya de leche materna combinada con charms en una cadena de plata a tu elección.",
    image: "charm-clienta",
  },
];

async function ensureSlug(name: string) {
  const base =
    name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "categoria";
  let n = 0;
  while (true) {
    const candidate = n === 0 ? base : `${base}-${n}`;
    const existing = await db.category.findUnique({ where: { slug: candidate } });
    if (!existing) return candidate;
    n += 1;
  }
}

async function main() {
  const category = await db.category.findUnique({ where: { name: CATEGORY } });
  if (category && category.order !== 0) {
    console.log("Joyas personalizadas ya fue cargada antes, se omite.");
    return;
  }
  if (!category) {
    await db.category.create({
      data: { name: CATEGORY, slug: await ensureSlug(CATEGORY) },
    });
    console.log(`Categoría creada: ${CATEGORY}`);
  }

  let created = 0;
  for (const item of PRODUCTS) {
    const imageUrl = `/images/clientas/${item.image}.webp`;
    const exists = await db.product.findFirst({ where: { imageUrl } });
    if (exists) continue;
    await db.product.create({
      data: {
        name: item.name,
        description: item.description,
        price: 0,
        imageUrl,
        category: CATEGORY,
        featured: Boolean(item.featured),
        active: true,
      },
    });
    created += 1;
    console.log(`OK ${item.name}`);
  }

  await db.category.update({ where: { name: CATEGORY }, data: { order: 1 } });

  console.log(
    created
      ? `Creados ${created} productos en ${CATEGORY}`
      : "Joyas personalizadas ya estaba cargada"
  );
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
