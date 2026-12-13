import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Envíos a todo Argentina | Aurea - Joyas de leche materna y ADN",
  description:
    "Envío gratis de tus muestras con etiqueta de Correo Argentino y entrega de tu joya de leche materna en tu domicilio, desde cualquier punto del país.",
  alternates: { canonical: "/envios-y-entregas" },
};

const steps = [
  "Preparar los 3 ml de leche materna y la pequeña muestra de ADN que utilizaremos para tu joya.",
  "Juntar y embalar cuidadosamente los materiales siguiendo nuestras indicaciones.",
  "Pegar la etiqueta de envío que te enviaremos.",
  "Despachar el paquete en el punto de Correo Argentino indicado.",
];

const bodyText = "text-[16px] leading-7 text-[#5c4a3d] sm:text-[17px] sm:leading-8";
const heading = "font-serif text-2xl leading-snug text-[#4a3b30] sm:text-3xl";

export default function EnviosYEntregasPage() {
  return (
    <main className="relative">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 50% at 12% 0%, #d4b89644, transparent 55%), radial-gradient(ellipse 55% 40% at 90% 30%, #c9956a22, transparent 50%)",
        }}
      />

      <article className="relative mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-14">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#a67c52]">
          Envíos
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-[#4a3b30] sm:text-5xl">
          ¡Tu recuerdo llega hasta nosotras y tu joya vuelve a vos! 🤍
        </h1>

        <p className={`mt-8 ${bodyText}`}>
          En ÁUREA queremos que crear tu joya sea una experiencia sencilla y
          especial desde el primer momento. Por eso, facilitamos el envío de tus
          materiales para que puedas realizar tu pedido desde cualquier punto de
          Argentina.
        </p>

        <h2 className={`mt-12 ${heading}`}>¿Cómo nos enviás tus muestras?</h2>
        <p className={`mt-3 ${bodyText}`}>
          ¡Es muy fácil! Nosotras nos encargamos de generar tu etiqueta de envío
          a través de Correo Argentino, sin costo para vos.
        </p>
        <p className={`mt-4 ${bodyText}`}>Solo tenés que:</p>

        <ol className={`mt-4 space-y-3 ${bodyText}`}>
          {steps.map((text, i) => (
            <li
              key={text}
              className="flex gap-4 rounded-2xl border border-[#e4d5c5] bg-white/70 px-5 py-4"
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8b1e2d] font-serif text-sm text-[#fdf5e6]"
              >
                {i + 1}
              </span>
              <span>{text}</span>
            </li>
          ))}
        </ol>
        <p className={`mt-5 ${bodyText}`}>
          ¡Así de sencillo! Nosotras gestionamos la etiqueta y vos solamente te
          ocupás de preparar y despachar tus recuerdos.
        </p>

        <h2 className={`mt-12 ${heading}`}>
          ¿El envío de las muestras tiene costo?
        </h2>
        <p className={`mt-3 ${bodyText}`}>
          ¡No! El envío de tus materiales hacia nuestro taller es GRATIS.
          Nosotras generamos y te enviamos la etiqueta de Correo Argentino para
          que puedas despachar tu paquete sin abonar el envío.
        </p>

        <h2 className={`mt-12 ${heading}`}>¿Cómo recibo mi joya terminada?</h2>
        <p className={`mt-3 ${bodyText}`}>
          Una vez que tu joya esté lista, coordinaremos el envío para que puedas
          recibirla cómodamente en tu domicilio o en el punto de entrega
          correspondiente.
        </p>

        <h2 className={`mt-12 ${heading}`}>¿Realizan envíos a todo el país?</h2>
        <p className={`mt-3 ${bodyText}`}>
          ¡Sí! Estamos en Paraná, Entre Ríos, y trabajamos con clientas de
          diferentes provincias de Argentina. No importa dónde estés: podemos
          ayudarte a crear tu joya desde cualquier lugar.
        </p>

        <h2 className={`mt-12 ${heading}`}>
          Un recuerdo especial, sin complicaciones.
        </h2>
        <p className={`mt-3 ${bodyText}`}>
          Queremos acompañarte durante todo el proceso, desde que recibimos tus
          materiales hasta que tu joya llega a tus manos.
        </p>

        <p className="mt-8 font-serif text-xl leading-snug text-[#4a3b30] sm:text-2xl">
          Vos elegís el recuerdo. Nosotras lo transformamos en una joya. 🤍
        </p>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#a67c52]">
          ÁUREA | Joyas de leche materna y ADN.
        </p>

        <Link
          href="/contacto"
          className="btn-press mt-8 inline-flex h-11 items-center rounded-full bg-[#4a3b30] px-6 text-sm font-medium text-[#f7f1ea] hover:bg-[#5c4a3d]"
        >
          Consultar por mi joya
        </Link>
      </article>
    </main>
  );
}
