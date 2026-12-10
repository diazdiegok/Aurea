import Link from "next/link";

export function CheckoutDisabled() {
  return (
    <main className="mx-auto max-w-lg px-5 py-20 text-center">
      <h1 className="font-display text-4xl text-[#f6f1ea]">Checkout no disponible</h1>
      <p className="mt-4 text-[#c9c0b6]">
        El pago online no está activo. Completá tu pedido por transferencia o WhatsApp
        desde el carrito.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-[#f6f1ea] px-6 py-3 text-[#070707]"
      >
        Volver al catálogo
      </Link>
    </main>
  );
}
