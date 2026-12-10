"use client";

import { useEffect, useState } from "react";

const SCENES = [
  {
    id: "mesa",
    word: "Mesa",
    name: "Todo lo que entra en una pieza.",
    image: "/proceso/mesa.png",
    position: "center center",
    fit: "contain",
  },
  {
    id: "polvo",
    word: "Polvo",
    name: "La base, antes de la gota.",
    image: "/proceso/polvo.png",
    position: "center center",
  },
  {
    id: "gota",
    word: "Gota",
    name: "Una sola gota empieza la pieza.",
    image: "/proceso/gota.png",
    position: "center 40%",
  },
  {
    id: "leche",
    word: "Leche",
    name: "La leche que queda en el dije.",
    image: "/proceso/leche.png",
    position: "center center",
  },
  {
    id: "molde",
    word: "Molde",
    name: "Corazón, gota, la forma elegida.",
    image: "/proceso/molde.png",
    position: "center center",
    fit: "contain",
  },
  {
    id: "dije",
    word: "Dije",
    name: "Se vierte en la plata.",
    image: "/proceso/dije.png",
    position: "center 42%",
  },
  {
    id: "perla",
    word: "Perla",
    name: "La pieza terminada.",
    image: "/proceso/perla.png",
    position: "center 46%",
  },
];

export function PieceReel() {
  const [active, setActive] = useState(0);
  const [inReel, setInReel] = useState(true);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-piece-scene]"));
    if (!nodes.length) return;
    const visible = new Set<number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = Number((entry.target as HTMLElement).dataset.pieceScene);
          if (entry.isIntersecting) {
            visible.add(index);
            entry.target.classList.add("is-in");
          } else {
            visible.delete(index);
          }
        }
        const current = [...visible].sort((a, b) => a - b).at(-1);
        if (current !== undefined) setActive(current);
        setInReel(visible.size > 0);
      },
      { threshold: [0.55] }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="piece-reel bg-[#f3eee4]">
      <style>{`
        .coffee-stage {
          display: grid;
          height: 100%;
          grid-template-columns: 1fr;
          grid-template-rows: 1.15fr 0.85fr;
        }
        @media (min-width: 900px) {
          .coffee-stage {
            grid-template-columns: 0.92fr 1.08fr;
            grid-template-rows: 1fr;
          }
        }
        .piece-object {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transform: scale(1.08);
          transition: transform 1.4s ease;
        }
        .is-in .piece-object {
          transform: scale(1);
        }
        @media (prefers-reduced-motion: reduce) {
          .piece-object { transition: none; transform: none; }
        }
      `}</style>
      {SCENES.map((scene, index) => (
        <section
          key={scene.id}
          data-piece-scene={index}
          className="relative h-[100svh] overflow-hidden bg-[#f3eee4] text-[#1a1612]"
        >
          <div className="coffee-stage">
            <div className="order-2 flex flex-col justify-end px-6 pb-14 sm:px-12 sm:pb-16 lg:order-1">
              <p className="text-[11px] font-medium uppercase tracking-[0.42em] text-[#8a7350]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2
                className="mt-2 font-serif font-semibold uppercase leading-[0.76] tracking-[-0.045em]"
                style={{ fontSize: "clamp(4.8rem, 11vw, 11rem)" }}
              >
                {scene.word}
              </h2>
              <p className="mt-4 max-w-xs text-sm text-[#5c5348]">{scene.name}</p>
            </div>
            <div className="order-1 min-h-0 overflow-hidden lg:order-2">
              <img
                className="piece-object"
                src={scene.image}
                alt={scene.name}
                style={{ objectPosition: scene.position, objectFit: (scene.fit as React.CSSProperties["objectFit"]) ?? "cover", background: "#1c1a17" }}
              />
            </div>
          </div>
        </section>
      ))}
      <div
        className={`pointer-events-none fixed bottom-8 right-6 z-30 flex flex-col gap-2 sm:right-8 ${
          inReel ? "opacity-100" : "opacity-0"
        }`}
      >
        {SCENES.map((scene, index) => (
          <span
            key={scene.id}
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: index === active ? "#f3eee4" : "rgba(243,238,228,.45)" }}
          />
        ))}
      </div>
    </div>
  );
}
