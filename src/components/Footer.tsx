"use client";

import { SITE } from "@/lib/config";
import { useChristmas } from "@/context/SiteThemeContext";
import { InstagramLink } from "@/components/InstagramLink";
import { InstagramIcon, WhatsAppIcon } from "@/components/Icons";

export function Footer() {
  const christmas = useChristmas();

  return (
    <footer
      className={`mt-auto border-t ${
        christmas
          ? "border-[#d4a353]/40 bg-gradient-to-r from-[#2c1216] via-[#3a191c] to-[#162b20] text-[#f7f1ea]"
          : "border-[#e4d5c5] bg-[#efe4d8]/70"
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-10 text-center sm:flex-row sm:justify-between sm:px-6 sm:text-left">
        <div>
          {christmas && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#e4c48a]">
              🎄 Felices Fiestas · Edición Navideña ✨
            </p>
          )}
          <p
            className={`font-serif tracking-[0.08em] ${
              christmas
                ? "mt-1.5 text-2xl text-[#fdf5e6]"
                : "text-xl text-[#4a3b30]"
            }`}
          >
            {SITE.name}
          </p>
          <p
            className={`mt-1 text-sm ${
              christmas ? "text-[#e6d7c8]" : "text-[#6d5c4d]"
            }`}
          >
            {SITE.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${SITE.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp"
            className={`btn-press inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium ${
              christmas
                ? "bg-[#e4c48a] text-[#1e140d] hover:bg-[#f0d7a8]"
                : "bg-[#4a3b30] text-[#f7f1ea] hover:bg-[#5c4a3d]"
            }`}
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
          <InstagramLink
            aria-label="Seguir en Instagram"
            className={`btn-press inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium ${
              christmas
                ? "border-[#e4c48a]/45 bg-white/10 text-[#fdf5e6] hover:bg-white/20"
                : "border-[#c9b29a] bg-white/50 text-[#4a3b30] hover:bg-white"
            }`}
          >
            <InstagramIcon className="h-4 w-4" />
            Instagram
          </InstagramLink>
        </div>
      </div>
    </footer>
  );
}
