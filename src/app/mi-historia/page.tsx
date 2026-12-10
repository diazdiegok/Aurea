import type { Metadata } from "next";
import { StoryLetter } from "@/components/StoryLetter";

export const metadata: Metadata = {
  title: "Mi historia | Aurea Joyas ADN",
  description:
    "AUREA nació para convertir recuerdos en una joya. La historia detrás de las piezas hechas con amor.",
};

export default function MiHistoriaPage() {
  return (
    <main className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(228,196,138,0.14), transparent 60%)",
        }}
      />
      <StoryLetter />
    </main>
  );
}
