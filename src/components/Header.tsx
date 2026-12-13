"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/config";
import { useCart } from "@/context/CartContext";
import { useChristmas } from "@/context/SiteThemeContext";
import { CartIcon, TruckIcon } from "@/components/Icons";

const NAV = [
  { href: "/", label: "Productos" },
  { href: "/joyas-leche-materna-adn", label: "Joyas de leche materna y ADN" },
  { href: "/joyas-cenizas", label: "Joyas con cenizas de cremación" },
  { href: "/preguntas-frecuentes", label: "Preguntas frecuentes" },
  { href: "/envios-y-entregas", label: "Envíos" },
  { href: "/mi-historia", label: "Mi historia" },
  { href: "/contacto", label: "Contacto" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const { count, openCart } = useCart();
  const pathname = usePathname();
  const christmas = useChristmas();
  const [pop, setPop] = useState(false);

  useEffect(() => {
    if (count <= 0) return;
    setPop(true);
    const t = window.setTimeout(() => setPop(false), 450);
    return () => window.clearTimeout(t);
  }, [count]);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md ${
        christmas
          ? "border-[#d4b896]/80 bg-[#f7f1ea]/95"
          : "border-[#e4d5c5]/70 bg-[#f7f1ea]/92"
      }`}
    >
      {christmas && (
        <div className="bg-gradient-to-r from-[#6d1724] via-[#8b1e2d] to-[#1a3c2b] px-4 py-1.5 text-center text-[11px] font-medium tracking-[0.14em] text-[#fdf5e6]">
          <span>🎄 Cápsula Navideña · Regalá una joya eterna esta Navidad · Envíos a todo el país ✨</span>
        </div>
      )}

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
          aria-label={SITE.brandFull}
        >
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#faf6f1] ring-1 ring-[#d4b896]/55 sm:h-11 sm:w-11">
            <Image
              src="/logo-header.webp"
              alt=""
              fill
              className="object-contain p-[1px]"
              sizes="44px"
              unoptimized
            />
          </span>
          <span className="flex min-w-0 items-center gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#a67c52] transition duration-300 group-hover:tracking-[0.32em] sm:text-[11px]">
              {SITE.tagline}
            </p>
            {christmas && (
              <span className="hidden items-center gap-1 rounded-full border border-[#8b1e2d]/25 bg-[#8b1e2d]/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#7a1c28] sm:inline-flex">
                <span aria-hidden="true">❄</span>
                Navidad
              </span>
            )}
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <Link
            href="/mi-pedido"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#e4d5c5] bg-white/80 px-2.5 py-2 text-[#5c4a3d] transition hover:border-[#c9b29a] hover:text-[#4a3b30] sm:gap-2 sm:px-4"
            aria-label="Consultar mi pedido"
          >
            <TruckIcon className="h-4 w-4 shrink-0" />
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.12em] sm:inline sm:text-xs">
              Consultar mi pedido
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.08em] sm:hidden">
              Pedido
            </span>
          </Link>
          <button
            type="button"
            onClick={openCart}
            aria-label="Abrir carrito"
            className={`btn-press relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
              christmas
                ? "bg-[#8b1e2d] text-[#fdf5e6] shadow-[0_6px_16px_-8px_rgba(139,30,45,0.7)] hover:bg-[#701623]"
                : "bg-[#4a3b30] text-[#f7f1ea] hover:bg-[#5c4a3d]"
            } ${pop ? "animate-cart-pop" : ""}`}
          >
            <CartIcon className="h-5 w-5" />
            {count > 0 && (
              <span
                className={`absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold shadow-sm ${
                  christmas
                    ? "bg-[#d4a353] text-[#1e140d]"
                    : "bg-[#a67c52] text-white"
                }`}
              >
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      <nav aria-label="Secciones" className="border-t border-[#e4d5c5]/70">
        <div className="mx-auto flex max-w-6xl items-stretch gap-1 overflow-x-auto px-2 sm:justify-center sm:px-6">
          {NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`shrink-0 border-b-2 px-3 py-2.5 text-[13px] font-medium transition sm:px-4 sm:text-sm ${
                  active
                    ? "border-[#a67c52] text-[#4a3b30]"
                    : "border-transparent text-[#6d5c4d] hover:border-[#d4b896] hover:text-[#4a3b30]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {christmas && (
      <div
        aria-hidden="true"
        className="pointer-events-none relative h-3 w-full overflow-hidden border-t border-[#e4d5c5]/50 bg-[#f7f1ea]/60"
      >
        <div className="mx-auto flex h-full max-w-6xl items-center justify-around px-4">
          {[
            "#c92a3e",
            "#e4b860",
            "#1f5c3a",
            "#e4b860",
            "#c92a3e",
            "#1f5c3a",
            "#e4b860",
            "#c92a3e",
            "#1f5c3a",
            "#e4b860",
            "#c92a3e",
            "#1f5c3a",
          ].map((color, idx) => (
            <span
              key={idx}
              className="christmas-bulb inline-block h-2 w-2 rounded-full"
              style={{
                backgroundColor: color,
                boxShadow: `0 0 8px 1px ${color}`,
                animationDelay: `${(idx % 4) * 0.55}s`,
              }}
            />
          ))}
        </div>
      </div>
      )}
    </header>
  );
}
