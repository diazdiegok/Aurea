"use client";

import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { PieceReel } from "@/components/PieceReel";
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

export function CatalogPage({
  initialProducts = null,
}: {
  initialProducts?: Product[] | null;
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts ?? []);
  const [loading, setLoading] = useState(initialProducts == null);
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");

  useEffect(() => {
    if (initialProducts) return;
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [initialProducts]);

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
      <PieceReel />

      <section id="coleccion" className="mx-auto max-w-7xl scroll-mt-20 px-0 pb-20 pt-0 sm:px-6">
        <Reveal className="px-5 pt-10 sm:px-0 sm:pt-14">
          <div className="relative overflow-hidden rounded-[1.6rem] border border-[#e4c48a]/25 bg-gradient-to-r from-[#1c0e11] via-[#13110e] to-[#0f1c16] px-6 py-5 sm:px-8 sm:py-6">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 50% 90% at 12% 50%, rgba(163,36,52,0.24), transparent 70%), radial-gradient(ellipse 45% 90% at 88% 50%, rgba(228,196,138,0.16), transparent 70%)",
              }}
              aria-hidden="true"
            />
            <div className="relative flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#e4c48a]">
                  ❄ Edición Navideña 2026
                </p>
                <p className="mt-1 font-serif text-xl text-[#f6f1ea] sm:text-2xl">
                  Regalá un recuerdo eterno esta Navidad
                </p>
              </div>
              <span className="w-fit rounded-full border border-[#e4c48a]/35 bg-[#e4c48a]/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#f0d7a8]">
                ✦ Cápsula Festiva
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal className="px-5 pb-2 pt-10 sm:px-0 sm:pt-12">
          <p className="text-[11px] uppercase tracking-[0.32em] text-[#e4c48a]">
            Colección · Navidad
          </p>
          <h2 className="mt-3 font-display text-5xl font-semibold tracking-[-0.04em] text-[#f6f1ea] sm:text-7xl">
            Las piezas
          </h2>
        </Reveal>

        <div className="sticky top-[64px] z-30 border-b border-white/10 bg-[#070707]/90 backdrop-blur-md sm:static sm:border-0 sm:bg-transparent sm:backdrop-blur-none">
          <div className="flex flex-col gap-3 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-0 sm:py-8">
            <div className="scrollbar-none flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`shrink-0 rounded-full px-4 py-2 text-[13px] transition duration-300 ${
                    sameCategory(category, cat)
                      ? "bg-[#f6f1ea] text-[#070707]"
                      : "text-[#b7aea4] ring-1 ring-white/15 hover:text-[#f6f1ea]"
                  }`}
                >
                  {cat}
                </button>
              ))}
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                aria-label="Ordenar piezas"
                className="rounded-full border border-white/15 bg-[#111] px-3 py-2 text-[13px] text-[#f6f1ea] outline-none"
              >
                <option value="featured">Destacadas</option>
                <option value="price-asc">Precio: menor a mayor</option>
                <option value="price-desc">Precio: mayor a menor</option>
                <option value="name">Nombre A–Z</option>
              </select>
            </div>
            <label className="relative w-full shrink-0 sm:max-w-xs">
              <span className="sr-only">Buscar piezas</span>
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#e4c48a]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar"
                className="w-full rounded-full border border-white/15 bg-[#111] py-2.5 pl-10 pr-4 text-sm text-[#f6f1ea] outline-none placeholder:text-[#8a7f74] focus:border-[#e4c48a]"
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
            <div className="rounded-3xl border border-dashed border-white/15 bg-white/5 p-12 text-center">
              <p className="font-display text-3xl text-[#f6f1ea]">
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
                  className="mt-4 rounded-full bg-[#f6f1ea] px-5 py-2 text-sm text-[#070707]"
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
