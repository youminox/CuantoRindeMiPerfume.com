"use client";

import Link from "next/link";
import { openChat, scrollToCalculator } from "@/lib/chat-constants";

export default function PerfumeEditorialHero({
  publishedCount,
}: {
  publishedCount: number;
}) {
  return (
    <section className="atelier-stage relative py-14 sm:py-20 lg:py-24">
      <div className="atelier-grid" aria-hidden="true" />
      <div
        className="mist-orb pointer-events-none absolute -top-24 right-[8%] h-72 w-72 rounded-full bg-[#c8962e]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="mist-orb pointer-events-none absolute -bottom-24 left-[6%] h-72 w-72 rounded-full bg-[#5c2434]/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="wrap relative z-10 grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#c8962e]/40 bg-[#c8962e]/15 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f7ebd2]">
            <span>Guía Técnica en Español</span>
            <span>·</span>
            <span>{publishedCount > 0 ? `${publishedCount} Guías Activas` : "Perfumería y Rendimiento"}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.06] text-white sm:text-5xl lg:text-6xl">
            Descubre exactamente{" "}
            <span className="bg-gradient-to-r from-[#f7ebd2] via-[#e2b453] to-[#c8962e] bg-clip-text text-transparent">
              cuánto rinde tu perfume
            </span>{" "}
            y su costo real por spray
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#d9d0c5] sm:text-lg">
            Calcula en segundos cuántas pulverizaciones entrega tu frasco (30 ml, 50 ml, 100 ml o
            200 ml), cuántos meses te durará según tus aplicaciones diarias y qué perfumes
            originales, árabes, económicos y de lujo ofrecen la mejor fijación real en Amazon.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToCalculator()}
              className="rounded-full bg-gradient-to-r from-[#c8962e] to-[#9a6f0a] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Calcular Duración y Costo por Spray →
            </button>
            <Link
              href="#comparativas-destacadas"
              className="rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-bold text-[#faf7f2] backdrop-blur-sm transition hover:border-[#f7ebd2]/50 hover:bg-white/10"
            >
              Ver Rankings y Reseñas
            </Link>
            <button
              type="button"
              onClick={() =>
                openChat("Quiero saber qué perfume dura más horas y rinde mejor por cada spray.")
              }
              className="rounded-full border border-[#c8962e]/35 bg-[#5c2434]/50 px-4 py-3.5 text-xs font-bold text-[#f7ebd2] transition hover:bg-[#5c2434]"
            >
              💬 Consultar al Asesor IA
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-white/15 bg-white/[0.05] p-6 backdrop-blur-md">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#f7ebd2]">
              Referencia Rápida de Rendimiento Real
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { k: "100 ml estándar", v: "~1.110 sprays", sub: "≈ 7 a 12 meses (3–5 sprays/día)" },
                { k: "50 ml diseñador", v: "~555 sprays", sub: "≈ 4 a 6 meses de uso frecuente" },
                { k: "200 ml ahorro", v: "~2.220 sprays", sub: "Baja 25–35% el costo por ml" },
                { k: "Decant 5 ml", v: "~60 sprays", sub: "Ideal 10–15 días en viaje TSA" },
              ].map((m) => (
                <div
                  key={m.k}
                  className="rounded-2xl border border-white/10 bg-[#14110f]/75 p-4"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#c7bdb2]">
                    {m.k}
                  </p>
                  <p className="mt-1 font-display text-xl font-extrabold text-[#f7ebd2]">{m.v}</p>
                  <p className="mt-1 text-[11px] leading-snug text-[#b3a89c]">{m.sub}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#c8962e]/30 bg-[#c8962e]/10 px-4 py-3 text-xs text-[#f7ebd2]">
              <span>Atomizador medio: 0,09 ml/spray</span>
              <span className="font-mono font-bold text-[#e2b453]">Presurizado: 0,12 ml</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
