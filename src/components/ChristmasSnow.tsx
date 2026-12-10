"use client";

import { usePathname } from "next/navigation";

const FLAKES = [
  { left: "3%", size: 15, duration: "14s", delay: "-2s", opacity: 0.65, char: "❄", color: "#c99c55" },
  { left: "9%", size: 12, duration: "18s", delay: "-9s", opacity: 0.75, char: "✦", color: "#9e2a3b" },
  { left: "16%", size: 18, duration: "13s", delay: "-4s", opacity: 0.55, char: "❅", color: "#b58642" },
  { left: "23%", size: 13, duration: "20s", delay: "-11s", opacity: 0.7, char: "❄", color: "#ffffff" },
  { left: "31%", size: 16, duration: "15s", delay: "-6s", opacity: 0.6, char: "✦", color: "#c99c55" },
  { left: "39%", size: 11, duration: "16s", delay: "-1s", opacity: 0.75, char: "❄", color: "#ffffff" },
  { left: "47%", size: 19, duration: "19s", delay: "-8s", opacity: 0.5, char: "❅", color: "#c99c55" },
  { left: "55%", size: 14, duration: "13s", delay: "-3s", opacity: 0.65, char: "❄", color: "#2d5a43" },
  { left: "63%", size: 17, duration: "17s", delay: "-12s", opacity: 0.6, char: "✦", color: "#c99c55" },
  { left: "71%", size: 12, duration: "12s", delay: "-5s", opacity: 0.75, char: "❄", color: "#ffffff" },
  { left: "79%", size: 16, duration: "18s", delay: "-10s", opacity: 0.6, char: "❅", color: "#9e2a3b" },
  { left: "87%", size: 14, duration: "14s", delay: "-7s", opacity: 0.68, char: "❄", color: "#c99c55" },
  { left: "94%", size: 18, duration: "16s", delay: "-2.5s", opacity: 0.6, char: "✦", color: "#ffffff" },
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
            fontSize: `${flake.size}px`,
            opacity: flake.opacity,
            color: flake.color,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        >
          {flake.char}
        </span>
      ))}
    </div>
  );
}
