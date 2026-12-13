import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Joyas leche materna y ADN | Aurea",
  description:
    "Un recuerdo único, transformado en una joya para toda la vida. Joyas artesanales personalizadas con leche materna y pequeñas muestras de ADN.",
};

const options = [
  {
    title: "La joya",
    text: "podés seleccionar entre nuestros diferentes modelos de anillos, dijes y otras piezas disponibles en plata.",
  },
  {
    title: "El diseño",
    text: "elegís cómo querés que se vea el interior de tu joya. Podemos crear composiciones delicadas y personalizadas, incorporando detalles, colores y elementos según tus gustos.",
  },
  {
    title: "Los recuerdos",
    text: "podés combinar leche materna con pequeñas muestras de ADN, como cabello u otros recuerdos que trabajamos en el taller.",
  },
];

const materials = [
  {
    title: "3 ml de leche materna",
    text: "una pequeña cantidad que será destinada a la elaboración de tu joya.",
  },
  {
    title: "Una pequeña muestra de ADN",
    text: "puede ser cabello, cordón umbilical u otro material que trabajemos en el taller, según el diseño elegido.",
  },
];

const gallery = [
  { src: "/images/clientas/regalo-corazon.webp", alt: "Dije de corazón con leche materna, un regalo del corazón" },
  { src: "/images/clientas/dije-corazon-leche.webp", alt: "Dije de corazón de plata con leche materna" },
  { src: "/images/clientas/feliz-dia-mama.webp", alt: "Dije de lactancia materna regalado para el Día de la Madre" },
  { src: "/images/clientas/dije-rectangular.webp", alt: "Dije rectangular de plata con leche materna" },
  { src: "/images/clientas/dije-gota.webp", alt: "Dije en forma de gota con leche materna" },
  { src: "/images/clientas/dije-redondo-corazon.webp", alt: "Dije redondo con leche materna y un corazón de cabello" },
  { src: "/images/clientas/dije-corazon-pelito.webp", alt: "Dije de corazón con leche materna y detalle de ADN" },
  { src: "/images/clientas/anillo-inicial.webp", alt: "Anillo de plata con leche materna e inicial" },
  { src: "/images/clientas/charm-clienta.webp", alt: "Clienta con su joya de leche materna en un collar con charm" },
];

const bodyText = "text-[16px] leading-7 text-[#5c4a3d] sm:text-[17px] sm:leading-8";
const heading = "font-serif text-2xl leading-snug text-[#4a3b30] sm:text-3xl";

export default function JoyasLecheMaternaAdnPage() {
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
          Joyas leche materna y ADN
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-[#4a3b30] sm:text-5xl">
          Un recuerdo único, transformado en una joya para toda la vida.
        </h1>

        <div className={`mt-8 space-y-5 ${bodyText}`}>
          <p>
            En ÁUREA creamos joyas artesanales que conservan los recuerdos más
            especiales de tu historia. Transformamos la leche materna y pequeñas
            muestras de ADN en piezas únicas, diseñadas especialmente para vos.
          </p>
          <p>
            Cada joya es personalizada desde el comienzo: podés elegir el modelo
            de joya en plata, su forma, los detalles y el diseño que llevará en
            su interior. Queremos que cada pieza represente tu historia y tenga
            un significado especial.
          </p>
        </div>

        <h2 className={`mt-12 ${heading}`}>
          Cómo podés personalizar tu joya?
        </h2>
        <p className="mt-2 font-medium text-[#8b1e2d]">
          ¡Vos elegís cómo querés que sea!
        </p>

        <ul className={`mt-6 space-y-4 ${bodyText}`}>
          {options.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-[#e4d5c5] bg-white/70 px-5 py-4"
            >
              <strong className="font-semibold text-[#4a3b30]">
                {item.title}:
              </strong>{" "}
              {item.text}
            </li>
          ))}
        </ul>
        <p className={`mt-5 ${bodyText}`}>
          Cada diseño se realiza de manera personalizada, teniendo en cuenta tus
          preferencias para crear una pieza verdaderamente especial.
        </p>

        <h2 className={`mt-12 ${heading}`}>
          ¿Qué necesitás para realizar tu joya?
        </h2>
        <p className={`mt-3 ${bodyText}`}>
          Para comenzar a crear tu recuerdo necesitamos:
        </p>

        <ul className={`mt-4 space-y-4 ${bodyText}`}>
          {materials.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-[#e4d5c5] bg-white/70 px-5 py-4"
            >
              <strong className="font-semibold text-[#4a3b30]">
                {item.title}:
              </strong>{" "}
              {item.text}
            </li>
          ))}
        </ul>
        <p className={`mt-5 ${bodyText}`}>
          Una vez que recibimos tus materiales, coordinamos los detalles de
          personalización y comenzamos a darle forma a tu pieza.
        </p>

        <h2 className={`mt-12 ${heading}`}>
          Una joya, una historia, un recuerdo para siempre.
        </h2>
        <p className={`mt-4 ${bodyText}`}>
          En ÁUREA creemos que los recuerdos más importantes merecen un lugar
          especial. Por eso, cada pieza se realiza artesanalmente y a pedido,
          convirtiendo algo tan íntimo y significativo en una joya que vas a
          poder llevar siempre con vos.
        </p>

        <h2 className={`mt-14 ${heading}`}>
          Joyas que ya cuentan una historia
        </h2>
        <p className={`mt-3 ${bodyText}`}>
          Algunas de las piezas que creamos y que ya llegaron a manos de
          nuestras clientas.
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {gallery.map((photo) => (
            <li
              key={photo.src}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#e4d5c5] bg-white/70 shadow-[0_14px_30px_-22px_rgba(74,59,48,0.6)]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 50vw, 240px"
                className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
            </li>
          ))}
        </ul>

        <p className="mt-12 font-serif text-xl leading-snug text-[#4a3b30] sm:text-2xl">
          Tu historia es única. Tu joya también debería serlo.
        </p>

        <Link
          href="/"
          className="btn-press mt-8 inline-flex h-11 items-center rounded-full bg-[#4a3b30] px-6 text-sm font-medium text-[#f7f1ea] hover:bg-[#5c4a3d]"
        >
          ♡ Elegí tu modelo y comenzá a crear la tuya.
        </Link>
      </article>
    </main>
  );
}
