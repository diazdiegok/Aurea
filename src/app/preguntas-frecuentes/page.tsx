import type { Metadata } from "next";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Preguntas frecuentes sobre joyas de leche materna | Aurea",
  description:
    "Resolvé tus dudas sobre joyas de leche materna y ADN: cuánta leche necesitás, qué muestras podés usar, tiempos de elaboración, cuidados y envíos.",
  alternates: { canonical: "/preguntas-frecuentes" },
};

const faqs: FaqItem[] = [
  {
    question: "¿Qué son las joyas de leche materna y ADN?",
    answer:
      "Son piezas de joyería personalizadas que permiten conservar recuerdos especiales de la maternidad y de la historia familiar. En ÁUREA transformamos leche materna y pequeñas muestras de ADN en joyas artesanales, creando diseños únicos y llenos de significado.",
  },
  {
    question: "¿Cuánta leche materna necesito para realizar mi joya?",
    answer:
      "Necesitamos solamente 3 ml de leche materna para comenzar a elaborar tu recuerdo. Es una pequeña cantidad que nos permite trabajar en la creación de tu pieza personalizada.",
  },
  {
    question: "¿Qué muestras de ADN puedo incorporar?",
    answer:
      "Podés elegir entre diferentes recuerdos, como cabello de tu bebé, cordón umbilical y otros materiales que trabajamos en el taller. También podemos asesorarte para combinar diferentes elementos en un mismo diseño.",
  },
  {
    question: "¿Puedo elegir el diseño de mi joya?",
    answer:
      "¡Por supuesto! En ÁUREA cada joya se personaliza a gusto del cliente. Podés elegir el modelo de la pieza en plata y también cómo querés que sea su diseño interior. Buscamos que cada creación represente tu historia y tus preferencias.",
  },
  {
    question: "¿Puedo combinar leche materna con cabello o cordón umbilical?",
    answer:
      "¡Sí! Podés crear una composición que combine diferentes recuerdos. Por ejemplo, leche materna y cabello de tu bebé en una misma joya. La composición se coordina previamente para adaptar el diseño al modelo elegido.",
  },
  {
    question: "¿Las joyas son de plata?",
    answer:
      "Sí, trabajamos con diferentes modelos de joyas en plata. Podés elegir la pieza que más te guste dentro de nuestro catálogo y personalizarla para convertirla en un recuerdo único.",
  },
  {
    question: "¿Las joyas se elaboran artesanalmente?",
    answer:
      "Sí. Cada pieza se trabaja de manera personalizada y a pedido. No se trata de una producción en serie: cada joya se prepara especialmente según los materiales y el diseño elegido por cada cliente.",
  },
  {
    question: "¿Cómo comienzo a realizar mi pedido?",
    answer:
      "¡Es muy sencillo! Primero elegís el modelo de joya que te gustaría tener. Luego coordinamos la personalización, te indicamos cómo preparar y enviar los materiales necesarios y comenzamos a trabajar en tu recuerdo.",
  },
  {
    question: "¿Realizan envíos a otras provincias?",
    answer:
      "¡Sí! Estamos en Paraná, Entre Ríos, y realizamos envíos a diferentes puntos de Argentina para que puedas encargar tu joya desde cualquier lugar del país.",
  },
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
      <JsonLd data={faqJsonLd(faqs)} />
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
          Preguntas frecuentes sobre nuestras joyas de leche materna y ADN
        </h1>
        <p className="mt-6 text-[16px] leading-7 text-[#5c4a3d] sm:text-[17px] sm:leading-8">
          Queremos que disfrutes cada parte de la experiencia de crear tu joya.
          Por eso, respondemos las preguntas más frecuentes para que conozcas
          cómo trabajamos y cómo podés conservar tus recuerdos de una manera
          única.
        </p>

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
