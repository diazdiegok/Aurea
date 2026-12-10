"use client";

import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { HeroBrand } from "@/components/HeroBrand";
import { SearchIcon } from "@/components/Icons";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string | null;
  category: string;
  featured: boolean;
  salePrice?: number | null;
  promotionPercent?: number | null;
  promotionEndsAt?: string | null;
};

const CATEGORY_ORDER = ["Plata 925", "ORO 18K", "Sin Bordes", "Bordes de Acero", "Mascotas"];
const PINNED_CATEGORIES = ["Plata 925", "ORO 18K"];

function categoryKey(value: string) {
  const n = value.trim().toLowerCase().replace(/\s+/g, " ");
  if (n === "18k" || n === "oro 18k" || n === "oro18k") return "oro 18k";
  if (n === "plata 925" || n === "plata925") return "plata 925";
  return n;
}

function sameCategory(a: string, b: string) {
  return categoryKey(a) === categoryKey(b);
}

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

function displayPrice(product: Product) {
  const onSale =
    product.salePrice != null &&
    product.salePrice < product.price &&
    (product.promotionPercent || 0) > 0;
  return onSale ? product.salePrice! : product.price;
}

export function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const unique = [...new Set(products.map((p) => p.category).filter(Boolean))];
    const labels = PINNED_CATEGORIES.map((pinned) => {
      if (sameCategory(pinned, "ORO 18K")) return "ORO 18K";
      return unique.find((c) => sameCategory(c, pinned)) ?? pinned;
    });
    const extra = unique.filter(
      (c) => !labels.some((label) => sameCategory(label, c))
    );
    extra.sort(
      (a, b) =>
        (CATEGORY_ORDER.findIndex((x) => sameCategory(x, a)) === -1
          ? 99
          : CATEGORY_ORDER.findIndex((x) => sameCategory(x, a))) -
        (CATEGORY_ORDER.findIndex((x) => sameCategory(x, b)) === -1
          ? 99
          : CATEGORY_ORDER.findIndex((x) => sameCategory(x, b)))
    );
    return ["Todos", ...labels, ...extra];
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (category !== "Todos" && !sameCategory(p.category, category)) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });

    const ranked = [...list];
    if (sort === "price-asc") {
      ranked.sort((a, b) => displayPrice(a) - displayPrice(b));
    } else if (sort === "price-desc") {
      ranked.sort((a, b) => displayPrice(b) - displayPrice(a));
    } else if (sort === "name") {
      ranked.sort((a, b) => a.name.localeCompare(b.name, "es"));
    } else {
      ranked.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return ranked;
  }, [products, category, query, sort]);

  const lookbookPiece =
    !query.trim() && category === "Todos" && sort === "featured"
      ? filtered.find((p) => p.featured) ?? null
      : null;
  const gridProducts = lookbookPiece
    ? filtered.filter((p) => p.id !== lookbookPiece.id)
    : filtered;

  return (
    <main>
      <section className="relative overflow-hidden border-b border-[#d4b896] bg-[linear-gradient(155deg,#f8efe6_0%,#f7f1ea_45%,#eef2ec_100%)]">
        <div
          className="pointer-events-none absolute inset-0 opacity-75"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 65% 55% at 12% 15%, rgba(139,30,45,0.14), transparent 55%), radial-gradient(ellipse 65% 55% at 90% 80%, rgba(29,66,47,0.14), transparent 55%), radial-gradient(ellipse 50% 45% at 50% 10%, rgba(212,163,83,0.18), transparent 55%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-3 select-none text-2xl opacity-70 sm:left-8 sm:top-5 sm:text-3xl"
        >
          ❄️ ✨
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-3 select-none text-2xl opacity-70 sm:right-8 sm:top-5 sm:text-3xl"
        >
          ✨ 🎄
        </div>
        <div className="pointer-events-none absolute -right-16 top-10 h-56 w-56 rounded-full bg-[#1d422f]/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-10 bottom-0 h-44 w-44 rounded-full bg-[#8b1e2d]/12 blur-3xl" />

        <HeroBrand />
      </section>

      <section className="mx-auto max-w-6xl px-0 pb-16 pt-0 sm:px-6 sm:pb-20 sm:pt-2">
        <Reveal className="px-5 pt-8 sm:px-0 sm:pt-10">
          <div className="relative overflow-hidden rounded-[1.5rem] border border-[#d4b896]/70 bg-gradient-to-r from-[#2c1518] via-[#3a1f1c] to-[#1d3025] px-6 py-5 text-[#f7f1ea] shadow-[0_18px_40px_-24px_rgba(74,59,48,0.55)] sm:px-8 sm:py-6">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 45% 90% at 15% 50%, rgba(228,196,138,0.18), transparent 70%), radial-gradient(ellipse 45% 90% at 88% 50%, rgba(228,196,138,0.14), transparent 70%)",
              }}
              aria-hidden="true"
            />
            <div className="relative flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#e4c48a]">
                  ❄ Edición Navideña 2026
                </p>
                <p className="mt-1 font-serif text-xl text-[#f7f1ea] sm:text-2xl">
                  Regalá un recuerdo eterno esta Navidad
                </p>
              </div>
              <span className="w-fit rounded-full border border-[#e4c48a]/40 bg-[#e4c48a]/15 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#f3dfb8]">
                ✦ Cápsula Festiva
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal className="px-5 pb-1 pt-8 text-center sm:px-0 sm:pt-10">
          <h2 className="font-serif text-3xl text-[#4a3b30] sm:text-4xl">
            Nuestras piezas
          </h2>
        </Reveal>

        <div className="sticky top-[56px] z-30 border-b border-[#e4d5c5]/80 bg-[#f7f1ea]/95 backdrop-blur-md sm:static sm:border-0 sm:bg-transparent sm:backdrop-blur-none">
          <div className="flex flex-col gap-3 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-0 sm:py-6">
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`shrink-0 rounded-full px-4 py-2 text-[13px] transition duration-300 sm:px-5 sm:text-sm ${
                    sameCategory(category, cat)
                      ? "bg-[#8b1e2d] text-[#fdf5e6] shadow-[0_8px_18px_-10px_rgba(139,30,45,0.8)]"
                      : "bg-white/70 text-[#6d5c4d] ring-1 ring-[#e4d5c5] hover:text-[#8b1e2d] hover:ring-[#d4a353]"
                  }`}
                >
                  {cat}
                </button>
              ))}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                aria-label="Ordenar piezas"
                className="rounded-full border border-[#e4d5c5] bg-white/80 px-3 py-2 text-[13px] text-[#5c4a3d] outline-none focus:border-[#c9b29a]"
              >
                <option value="featured">Destacadas</option>
                <option value="price-asc">Precio: menor a mayor</option>
                <option value="price-desc">Precio: mayor a menor</option>
                <option value="name">Nombre A–Z</option>
              </select>
            </div>
            <label className="relative w-full shrink-0 sm:max-w-xs">
              <span className="sr-only">Buscar piezas</span>
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a67c52]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar"
                className="w-full rounded-full border border-[#e4d5c5] bg-white/80 py-2.5 pl-10 pr-4 text-sm text-[#4a3b30] outline-none placeholder:text-[#8a7b6e] focus:border-[#c9b29a] focus:ring-2 focus:ring-[#c9956a]/20"
              />
            </label>
          </div>
        </div>

        <div className="px-4 sm:px-0">
          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="skeleton-shimmer aspect-[4/5] rounded-[1.35rem]"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#d4b896] bg-white/50 p-12 text-center">
              <p className="font-serif text-2xl text-[#4a3b30]">
                {query.trim() || category !== "Todos"
                  ? "No encontramos piezas con esa búsqueda"
                  : "Pronto vas a ver productos acá"}
              </p>
              {(query.trim() || category !== "Todos") && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("Todos");
                  }}
                  className="mt-4 rounded-full bg-[#4a3b30] px-5 py-2 text-sm text-white"
                >
                  Ver toda la colección
                </button>
              )}
            </div>
          ) : (
            <div key={`${category}-${sort}-${query}`} className="space-y-5 sm:space-y-7">
              {lookbookPiece && (
                <Reveal>
                  <ProductCard product={lookbookPiece} variant="lookbook" />
                </Reveal>
              )}
              {gridProducts.length > 0 && (
                <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
                  {gridProducts.map((product, index) => (
                    <Reveal
                      key={product.id}
                      className="h-full"
                      delay={Math.min(index % 3, 2) * 40}
                    >
                      <ProductCard product={product} />
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
