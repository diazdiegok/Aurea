import { execSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL no está definida. Configurá el Postgres de Render.");
  process.exit(1);
}

console.log("Aplicando migraciones...");
execSync("npx prisma migrate deploy", {
  stdio: "inherit",
  cwd: root,
  env: {
    ...process.env,
    DATABASE_URL: process.env.DIRECT_URL || process.env.DATABASE_URL,
  },
});

console.log("Verificando productos iniciales...");
try {
  execSync("npx tsx prisma/seed-if-empty.mts", { stdio: "inherit", cwd: root });
} catch {
  console.warn("Seed inicial omitido o falló.");
}

console.log("Aplicando fotos de producto corregidas...");
try {
  execSync("npx tsx prisma/apply-product-image-fixes.mts", {
    stdio: "inherit",
    cwd: root,
  });
} catch {
  console.warn("No se pudieron aplicar fixes de fotos.");
}

console.log("Cargando Joyas personalizadas...");
try {
  execSync("npx tsx prisma/seed-personalizadas.mts", {
    stdio: "inherit",
    cwd: root,
  });
} catch {
  console.warn("No se pudo cargar Joyas personalizadas.");
}

console.log("Ajustando nombres y descripciones de productos...");
try {
  execSync("npx tsx prisma/fix-product-texts.mts", {
    stdio: "inherit",
    cwd: root,
  });
} catch {
  console.warn("No se pudieron ajustar los textos de productos.");
}

console.log("Iniciando servidor...");
execSync("npx next start", { stdio: "inherit", cwd: root });
