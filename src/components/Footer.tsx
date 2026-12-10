import Link from "next/link";
import { SITE } from "@/lib/config";
import { InstagramLink } from "@/components/InstagramLink";
import { InstagramIcon, WhatsAppIcon } from "@/components/Icons";

const LINKS = [
  { href: "/", label: "Productos" },
  { href: "/joyas-cenizas", label: "Joyas con cenizas" },
  { href: "/mi-historia", label: "Historia" },
  { href: "/contacto", label: "Contacto" },
  { href: "/mi-pedido", label: "Mi pedido" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#e4c48a]/20 bg-[#070707]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6">
        <p className="mb-3 text-[11px] uppercase tracking-[0.32em] text-[#e4c48a]">
          ❄ Felices Fiestas · Edición Navideña ❄
        </p>
        <p className="font-display text-[18vw] font-semibold leading-none tracking-[-0.06em] text-[#f6f1ea] sm:text-8xl">
          Aurea
        </p>
        <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-serif text-2xl text-[#d9d0c6]">{SITE.manifesto}</p>
            <nav className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#b7aea4]">
              {LINKS.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-[#f6f1ea]">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp"
              className="btn-press inline-flex h-11 items-center gap-2 rounded-full bg-[#f6f1ea] px-5 text-sm font-medium text-[#070707] hover:bg-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <InstagramLink
              aria-label="Seguir en Instagram"
              className="btn-press inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-medium text-[#f6f1ea] hover:border-[#e4c48a]"
            >
              <InstagramIcon className="h-4 w-4" />
              Instagram
            </InstagramLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
