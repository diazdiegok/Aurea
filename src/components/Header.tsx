"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/config";
import { useCart } from "@/context/CartContext";
import { CartIcon, TruckIcon } from "@/components/Icons";

const NAV = [
  { href: "/", label: "Productos" },
  { href: "/joyas-cenizas", label: "Cenizas" },
  { href: "/mi-historia", label: "Historia" },
  { href: "/contacto", label: "Contacto" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const { count, openCart } = useCart();
  const pathname = usePathname();
  const [pop, setPop] = useState(false);
  const [solid, setSolid] = useState(pathname !== "/");

  useEffect(() => {
    if (count <= 0) return;
    setPop(true);
    const t = window.setTimeout(() => setPop(false), 450);
    return () => window.clearTimeout(t);
  }, [count]);

  useEffect(() => {
    if (pathname !== "/") {
      setSolid(true);
      return;
    }
    const onScroll = () => {
      const reel = document.querySelector(".piece-reel");
      if (!reel) {
        setSolid(false);
        return;
      }
      setSolid(reel.getBoundingClientRect().bottom < 72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const onStory = pathname === "/" && !solid;

  return (
    <header
      className={`top-0 z-40 border-b backdrop-blur-xl ${
        pathname === "/" ? "fixed inset-x-0" : "sticky"
      } ${
        onStory
          ? "border-black/10 bg-[#f3eee4]/80"
          : "border-white/10 bg-[#070707]/85"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label={SITE.brandFull}>
          <span
            className={`font-display text-[15px] font-semibold tracking-[0.28em] ${
              onStory ? "text-[#1a1612]" : "text-[#f6f1ea]"
            }`}
          >
            AUREA
          </span>
          <span
            className={`hidden items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.18em] md:inline-flex ${
              onStory
                ? "border-[#8b1e2d]/30 bg-[#8b1e2d]/10 text-[#7a1c28]"
                : "border-[#e4c48a]/35 bg-[#8b1e2d]/25 text-[#f0d7a8]"
            }`}
          >
            <span aria-hidden="true">❄</span>
            Navidad
          </span>
        </Link>

        <nav
          aria-label="Secciones"
          className="scrollbar-none flex min-w-0 flex-1 items-center gap-1 overflow-x-auto"
        >
          {NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[12px] uppercase tracking-[0.16em] transition sm:px-4 ${
                  active
                    ? onStory
                      ? "bg-[#1a1612] text-[#f3eee4]"
                      : "bg-white text-[#070707]"
                    : onStory
                      ? "text-[#5c5348] hover:text-[#1a1612]"
                      : "text-[#b7aea4] hover:text-[#f6f1ea]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/mi-pedido"
            className={`inline-flex h-10 items-center gap-2 rounded-full border px-3 transition sm:px-4 ${
              onStory
                ? "border-black/15 text-[#1a1612] hover:border-[#8a7350]"
                : "border-white/15 text-[#f6f1ea] hover:border-[#e4c48a] hover:text-[#e4c48a]"
            }`}
            aria-label="Consultar mi pedido"
          >
            <TruckIcon className="h-4 w-4" />
            <span className="hidden text-[11px] uppercase tracking-[0.14em] sm:inline">
              Pedido
            </span>
          </Link>
          <button
            type="button"
            onClick={openCart}
            aria-label="Abrir carrito"
            className={`btn-press relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#e4c48a] text-[#070707] hover:bg-[#f0d7a8] ${
              pop ? "animate-cart-pop" : ""
            }`}
          >
            <CartIcon className="h-4 w-4" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] font-bold text-[#070707]">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
