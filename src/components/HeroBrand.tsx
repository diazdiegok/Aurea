"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SITE } from "@/lib/config";
import { useChristmas } from "@/context/SiteThemeContext";
import { InstagramLink } from "@/components/InstagramLink";
import { InstagramIcon, WhatsAppIcon } from "@/components/Icons";

const HERO_TITLE = "Joyas de leche materna";

export function HeroBrand() {
  const christmas = useChristmas();
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);
  const [showRest, setShowRest] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduceMotion(prefersReduce);

    if (prefersReduce) {
      setTyped(HERO_TITLE);
      setDone(true);
      setShowRest(true);
      return;
    }

    let i = 0;
    const full = HERO_TITLE;
    let interval: number | undefined;
    const startDelay = window.setTimeout(() => {
      interval = window.setInterval(() => {
        i += 1;
        setTyped(full.slice(0, i));
        if (i >= full.length) {
          if (interval) window.clearInterval(interval);
          setDone(true);
          window.setTimeout(() => setShowRest(true), 180);
        }
      }, 95);
    }, 550);

    return () => {
      window.clearTimeout(startDelay);
      if (interval) window.clearInterval(interval);
    };
  }, []);

  return (
    <div className="relative mx-auto grid max-w-5xl items-center gap-7 px-5 py-12 sm:gap-10 sm:px-6 sm:py-16 md:grid-cols-[auto_1fr] md:py-20">
      <div className="relative mx-auto md:mx-0">
        <div
          className={`relative h-52 w-52 overflow-hidden rounded-full bg-[#faf6f1] sm:h-64 sm:w-64 md:h-72 md:w-72 ${
            christmas
              ? "shadow-[0_22px_55px_-18px_rgba(139,30,45,0.45)] ring-4 ring-[#d4a353]/65"
              : "shadow-[0_22px_50px_-20px_rgba(74,59,48,0.5)] ring-1 ring-[#d4b896]/55"
          } ${reduceMotion ? "" : "animate-logo-drop"}`}
        >
          <div className="relative h-full w-full">
            <Image
              src="/logo-hero.webp"
              alt="Aurea - Joyas de leche materna y ADN, logo"
              fill
              className="object-contain p-1"
              sizes="(max-width: 640px) 208px, (max-width: 768px) 256px, 288px"
              priority
              unoptimized
            />
          </div>
        </div>
        {christmas && (
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#e4c48a]/70 bg-gradient-to-r from-[#7a1826] via-[#8b1e2d] to-[#1d422f] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#fdf5e6] shadow-md">
            🎄 Edición Navidad
          </span>
        )}
      </div>

      <div className="text-center md:text-left">
        
        <h1
          className="font-serif text-[2.4rem] leading-[1] tracking-[0.02em] text-[#4a3b30] sm:text-5xl md:text-6xl"
        >
          <span className="sr-only">{HERO_TITLE}</span>
          <span aria-hidden="true">{typed}</span>
          <span
            className={`ml-0.5 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] align-baseline ${
              christmas ? "bg-[#8b1e2d]" : "bg-[#a67c52]"
            } ${done ? "opacity-0" : "animate-caret"}`}
            aria-hidden="true"
          />
        </h1>

        <div
          className={`transition-all duration-700 ${
            showRest ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          <p className="mx-auto mt-5 max-w-md font-serif text-xl leading-snug text-[#5c4a3d] md:mx-0 md:text-2xl">
            {SITE.manifesto}
          </p>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-[#5c4a3d] md:mx-0 md:text-base">
            Creamos joyas personalizadas en plata con leche materna y ADN,
            conservando tus recuerdos más especiales en piezas únicas,
            elaboradas artesanalmente.
          </p>
          <p
            className={`mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] ${
              christmas ? "text-[#8b1e2d]" : "text-[#a67c52]"
            }`}
          >
            Leche materna | Cabello | Cordón umbilical | Cenizas
          </p>
          <p className="mt-2 text-sm text-[#5c4a3d]">
            Paraná, Entre Ríos · Envíos a todo Argentina
          </p>

          <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:justify-center md:justify-start">
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-press inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium ${
                christmas
                  ? "bg-[#8b1e2d] text-[#fdf5e6] shadow-[0_12px_26px_-12px_rgba(139,30,45,0.75)] hover:bg-[#701623]"
                  : "bg-[#4a3b30] text-[#f7f1ea] shadow-[0_10px_24px_-12px_rgba(74,59,48,0.7)] hover:bg-[#5c4a3d]"
              }`}
            >
              <WhatsAppIcon className="h-4 w-4" />
              Consultar por WhatsApp
            </a>
            <InstagramLink
              className={`btn-press inline-flex items-center justify-center gap-2 rounded-full border bg-white px-6 py-3.5 text-sm font-medium text-[#4a3b30] ${
                christmas
                  ? "border-[#d4a353] hover:bg-[#fdf8f0]"
                  : "border-[#c9b29a] hover:bg-[#f7f1ea]"
              }`}
            >
              <InstagramIcon className="h-4 w-4" />
              Instagram
            </InstagramLink>
          </div>
        </div>
      </div>
    </div>
  );
}
