"use client";

import Image from "next/image";
import { SITE } from "@/lib/config";
import { InstagramLink } from "@/components/InstagramLink";
import { InstagramIcon, WhatsAppIcon } from "@/components/Icons";

const TICKER = [
  "Leche materna",
  "Cenizas",
  "Plata 925",
  "Oro 18k",
  "ADN",
  "Mascotas",
];

export function HeroBrand({
  imageUrl,
  imageName,
}: {
  imageUrl?: string | null;
  imageName?: string | null;
}) {
  return (
    <div className="relative overflow-hidden">
      <style>{`
        @media (min-width: 1024px) {
          .hero-grid { grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); }
          .hero-frame { max-width: none; height: min(78vh, 760px); }
        }
      `}</style>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 80% 20%, rgba(228,196,138,0.18), transparent 55%), radial-gradient(ellipse 50% 40% at 10% 90%, rgba(255,255,255,0.06), transparent 50%)",
        }}
      />

      <div className="hero-grid relative mx-auto grid max-w-7xl gap-10 px-5 pb-10 pt-12 sm:px-6 sm:pb-14 sm:pt-16">
        {imageUrl && (
          <figure
            className="hero-frame relative order-first mx-auto w-full max-w-xl overflow-hidden rounded-[1.75rem] bg-[#121212] ring-1 ring-white/10 lg:order-last lg:mx-0 lg:max-w-none"
            style={{ height: "min(74vh, 760px)", minHeight: 420 }}
          >
            <div className="relative h-full w-full">
              <Image
                src={imageUrl}
                alt={imageName || "Pieza de Aurea"}
                fill
                priority
                unoptimized
                sizes="(max-width: 1024px) 90vw, 36rem"
                className="object-cover"
                style={{ objectPosition: "center 46%", transform: "scale(1.28)" }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/10" />
              {imageName && (
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#e4c48a]">
                    Pieza
                  </p>
                  <p className="mt-1 font-serif text-2xl leading-tight text-[#f6f1ea] sm:text-3xl">
                    {imageName}
                  </p>
                </figcaption>
              )}
            </div>
          </figure>
        )}
        <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.42em] text-[#e4c48a]">
          {SITE.tagline}
          <span className="mx-3 text-white/30">/</span>
          Paraná
        </p>

        <h1 className="mt-4 font-display text-7xl font-semibold leading-[0.82] tracking-[-0.06em] text-[#f6f1ea] sm:text-8xl lg:text-[7.4rem]">
          Aurea
        </h1>

        <div className="mt-6 flex flex-col gap-8">
          <p className="max-w-md font-serif text-2xl leading-snug text-[#d9d0c6] sm:text-3xl">
            {SITE.manifesto}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#coleccion"
              className="btn-press inline-flex items-center justify-center rounded-full bg-[#f6f1ea] px-6 py-3.5 text-sm font-medium text-[#070707] hover:bg-white"
            >
              Ver la colección
            </a>
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-[#f6f1ea] hover:border-[#e4c48a] hover:text-[#e4c48a]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <InstagramLink className="btn-press inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-[#f6f1ea] hover:border-[#e4c48a] hover:text-[#e4c48a]">
              <InstagramIcon className="h-4 w-4" />
              Instagram
            </InstagramLink>
          </div>
        </div>
        </div>
      </div>

      <div className="relative border-y border-white/10 py-3">
        <div className="overflow-hidden">
          <div className="marquee-track flex w-max gap-8 pr-8">
            {[0, 1].map((copy) => (
              <p
                key={copy}
                className="flex gap-8 text-[11px] uppercase tracking-[0.32em] text-[#b7aea4]"
                aria-hidden={copy === 1}
              >
                {TICKER.map((item) => (
                  <span key={`${copy}-${item}`} className="flex items-center gap-8">
                    {item}
                    <span className="text-[#e4c48a]">✦</span>
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
