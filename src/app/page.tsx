import { CatalogPage } from "@/components/CatalogPage";

const LIVE = "https://aurea-isyq.onrender.com";

async function publishedProducts() {
  if (process.env.DATABASE_URL) return null;
  try {
    const response = await fetch(`${LIVE}/api/products`, { cache: "no-store" });
    const data = await response.json();
    if (!Array.isArray(data)) return [];
    return data.map((product) => ({
      ...product,
      imageUrl:
        typeof product.imageUrl === "string" && product.imageUrl.startsWith("/")
          ? `${LIVE}${product.imageUrl}`
          : product.imageUrl,
    }));
  } catch {
    return [];
  }
}

export default async function Home() {
  const initialProducts = await publishedProducts();
  return <CatalogPage initialProducts={initialProducts} />;
}
