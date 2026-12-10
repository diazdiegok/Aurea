"use client";

import { usePathname } from "next/navigation";

const FLAKES = [
  { left: "4%", size: 5, duration: "13s", delay: "-2s", opacity: 0.45, gold: false },
  { left: "11%", size: 7, duration: "17s", delay: "-9s", opacity: 0.35, gold: true },
  { left: "18%", size: 4, duration: "12s", delay: "-4s", opacity: 0.5, gold: false },
  { left: "26%", size: 6, duration: "19s", delay: "-11s", opacity: 0.3, gold: false },
  { left: "34%", size: 8, duration: "15s", delay: "-6s", opacity: 0.4, gold: true },
  { left: "42%", size: 4, duration: "14s", delay: "-1s", opacity: 0.45, gold: false },
  { left: "51%", size: 6, duration: "18s", delay: "-8s", opacity: 0.35, gold: false },
  { left: "59%", size: 5, duration: "13s", delay: "-3s", opacity: 0.5, gold: true },
  { left: "67%", size: 7, duration: "16s", delay: "-12s", opacity: 0.32, gold: false },
  { left: "75%", size: 4, duration: "11s", delay: "-5s", opacity: 0.45, gold: false },
  { left: "83%", size: 6, duration: "17s", delay: "-10s", opacity: 0.38, gold: true },
  { left: "91%", size: 5, duration: "14s", delay: "-7s", opacity: 0.42, gold: false },
  { left: "96%", size: 4, duration: "15s", delay: "-2.5s", opacity: 0.35, gold: false },
] as const;

export function ChristmasSnow() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <div
      aria-hidden="true"
      className="christmas-snow pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {FLAKES.map((flake, i) => (
        <span
          key={i}
          className="christmas-flake"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            background: flake.gold
              ? "radial-gradient(circle, #f3d9a4 0%, rgba(228,196,138,0) 72%)"
              : "radial-gradient(circle, #ffffff 0%, rgba(255,255,255,0) 72%)",
          }}
        />
      ))}
    </div>
  );
}
