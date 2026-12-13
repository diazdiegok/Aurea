import type { Metadata } from "next";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Preguntas frecuentes | Aurea",
  description:
    "Resolvé tus dudas sobre las joyas de leche materna: tiempos de elaboración, cuidados, regalos y cómo consultar modelos y precios.",
};

const faqs: FaqItem[] = [
  {
    question: "¿Cuánto demora la elaboración?",
    answer:
      "El tiempo de elaboración depende del modelo elegido, la personalización y la cantidad de pedidos en el taller. Al momento de realizar tu compra te informaremos el plazo estimado de entrega.",
  },
  {
    question: "¿Cómo debo cuidar mi joya de leche materna?",
    answer:
      "Para conservar tu joya en buenas condiciones, recomendamos evitar la exposición prolongada al sol, el contacto con productos químicos y perfumes, y la humedad. También es preferible retirarla antes de bañarte y guardarla en un lugar seco cuando no la utilices.",
  },
  {
    question: "¿Puedo hacer una joya aunque mi bebé ya no tome leche materna?",
    answer:
      "¡Claro que sí! No importa cuánto tiempo haya pasado desde tu lactancia. Si conservás leche materna, podés consultar con nosotras para conocer las condiciones necesarias para utilizarla en tu joya.",
  },
  {
    question: "¿Puedo regalar una joya de leche materna?",
    answer:
      "¡Sí! Es una opción muy especial para regalar a una mamá, una pareja o alguien querido. Podés elegir el modelo y personalizarlo para crear un regalo cargado de significado.",
  },
  {
    question: "¿Cómo puedo consultar los modelos y precios?",
    answer:
      "Podés recorrer nuestro catálogo, conocer los diferentes modelos disponibles y comunicarte con nosotras para recibir asesoramiento personalizado. Te ayudaremos a encontrar la joya ideal para conservar tu recuerdo.",
  },
];

export default function PreguntasFrecuentesPage() {
  return (
    <main className="relative">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 50% at 12% 0%, #d4b89644, transparent 55%), radial-gradient(ellipse 55% 40% at 90% 30%, #c9956a22, transparent 50%)",
        }}
      />

      <section className="relative mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-14">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#a67c52]">
          Tus dudas, resueltas
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-[#4a3b30] sm:text-5xl">
          Preguntas frecuentes
        </h1>

        <div className="mt-8">
          <FaqAccordion items={faqs} />
        </div>

        <p className="mt-12 font-serif text-xl leading-snug text-[#4a3b30] sm:text-2xl">
          En ÁUREA transformamos pequeños recuerdos en piezas que cuentan
          grandes historias. Porque hay momentos que merecen acompañarnos para
          siempre. 🤍
        </p>
      </section>
    </main>
  );
}
