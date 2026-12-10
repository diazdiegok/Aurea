import { SITE } from "@/lib/config";
import { InstagramLink } from "@/components/InstagramLink";
import { InstagramIcon, WhatsAppIcon } from "@/components/Icons";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#d4a353]/40 bg-gradient-to-r from-[#2c1216] via-[#3a191c] to-[#162b20] text-[#f7f1ea]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-10 text-center sm:flex-row sm:justify-between sm:px-6 sm:text-left">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#e4c48a]">
            🎄 Felices Fiestas · Edición Navideña ✨
          </p>
          <p className="mt-1.5 font-serif text-2xl tracking-[0.08em] text-[#fdf5e6]">
            {SITE.name}
          </p>
          <p className="mt-1 text-sm text-[#e6d7c8]">{SITE.subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${SITE.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp"
            className="btn-press inline-flex h-11 items-center gap-2 rounded-full bg-[#e4c48a] px-5 text-sm font-medium text-[#1e140d] hover:bg-[#f0d7a8]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
          <InstagramLink
            aria-label="Seguir en Instagram"
            className="btn-press inline-flex h-11 items-center gap-2 rounded-full border border-[#e4c48a]/45 bg-white/10 px-5 text-sm font-medium text-[#fdf5e6] hover:bg-white/20"
          >
            <InstagramIcon className="h-4 w-4" />
            Instagram
          </InstagramLink>
        </div>
      </div>
    </footer>
  );
}
