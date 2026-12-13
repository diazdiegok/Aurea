"use client";

import { useEffect, useState } from "react";

export function AdminChristmas() {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/site-settings")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json) setEnabled(Boolean(json.christmasMode));
      })
      .catch(() => {});
  }, []);

  async function toggle() {
    if (enabled === null) return;
    const next = !enabled;
    setSaving(true);
    setMessage("");
    const res = await fetch("/api/admin/site-settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ christmasMode: next }),
    });
    const json = await res.json().catch(() => ({}));
    setSaving(false);
    if (!res.ok) {
      setMessage(json.error || "No se pudo guardar");
      return;
    }
    setEnabled(Boolean(json.christmasMode));
    setMessage(
      json.christmasMode
        ? "Modo Navidad activado. Ya se ve en la tienda."
        : "Modo Navidad desactivado. La tienda volvió al estilo de siempre."
    );
  }

  return (
    <div className="mb-6 rounded-2xl border border-[#e8ddd3] bg-white p-6 shadow-sm">
      <h2 className="font-serif text-xl text-stone-800">Modo Navidad</h2>
      <p className="mt-1 text-sm text-[#9a8b7e]">
        Activa o desactiva el estilo navideño de toda la tienda: barra festiva,
        luces, nieve, cartel de Navidad y colores rojo y verde. Al desactivarlo
        la web vuelve al estilo de antes.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button
          type="button"
          role="switch"
          aria-checked={enabled === true}
          disabled={enabled === null || saving}
          onClick={toggle}
          className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors duration-300 disabled:opacity-60 ${
            enabled ? "bg-[#8b1e2d]" : "bg-[#d9cdbf]"
          }`}
        >
          <span
            className={`inline-block h-6 w-6 rounded-full bg-white shadow transition-transform duration-300 ${
              enabled ? "translate-x-7" : "translate-x-1"
            }`}
          />
          <span className="sr-only">Modo Navidad</span>
        </button>
        <span className="text-sm font-medium text-[#5c4a3d]">
          {enabled === null
            ? "Cargando..."
            : enabled
              ? "Activado 🎄"
              : "Desactivado"}
        </span>
      </div>

      {message && <p className="mt-4 text-sm text-[#7a6a5c]">{message}</p>}
    </div>
  );
}
