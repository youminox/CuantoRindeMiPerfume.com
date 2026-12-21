"use client";

import { useState } from "react";
import { scrollToCalculator } from "@/lib/chat-constants";

const CONCENTRATIONS = [
  {
    key: "EDC" as const,
    name: "Eau de Cologne (EDC)",
    oilPct: "2% – 5%",
    hours: "2 a 3 h",
    sprays: "6 – 8 sprays",
    idealFor: "Después de la ducha, calor extremo y frescura inmediata sin invadir.",
    efficiency: "Consumo rápido: requiere reaplicación con atomizador de viaje de 5–10 ml.",
    presetSprays: 7,
  },
  {
    key: "EDT" as const,
    name: "Eau de Toilette (EDT)",
    oilPct: "5% – 15%",
    hours: "4 a 6 h",
    sprays: "4 – 6 sprays",
    idealFor: "Uso diario, oficina, primavera/verano y salidas luminosas con proyección ágil.",
    efficiency: "Excelente equilibrio: un frasco de 100 ml rinde ~6 a 8 meses a 5 sprays/día.",
    presetSprays: 5,
  },
  {
    key: "EDP" as const,
    name: "Eau de Parfum (EDP)",
    oilPct: "15% – 20%",
    hours: "6 a 10 h",
    sprays: "3 – 4 sprays",
    idealFor: "Todo el día sin reaplicar, citas, otoño/invierno y máxima relación duración/precio.",
    efficiency: "Mejor costo por hora de aroma: un 100 ml rinde fácilmente 9 a 12 meses.",
    presetSprays: 4,
  },
  {
    key: "PARFUM" as const,
    name: "Parfum / Extrait / Elixir",
    oilPct: "20% – 40%",
    hours: "10 a 14+ h",
    sprays: "2 – 3 sprays",
    idealFor: "Noches frías, eventos formales y pieles secas que absorben rápido las fragancias.",
    efficiency: "Aunque el ml cuesta más, usar solo 2 sprays hace que 60 ml duren más que 100 ml EDT.",
    presetSprays: 2,
  },
  {
    key: "MIST" as const,
    name: "Body Mist / Bruma Corporal",
    oilPct: "1% – 3%",
    hours: "2 a 4 h",
    sprays: "8 – 12 sprays",
    idealFor: "Capas suaves (layering), verano, gimnasio y perfumado ligero de ropa o cabello.",
    efficiency: "Frascos de 240–250 ml muy económicos por pulverización pero de fijación corta.",
    presetSprays: 9,
  },
];

export default function ConcentrationCompareBlock() {
  const [active, setActive] = useState(2); // EDP default
  const item = CONCENTRATIONS[active];

  return (
    <section className="wrap py-16">
      <div className="perfume-card overflow-hidden p-6 sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
              Guía Visual de Concentraciones
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#171412] sm:text-3xl">
              EDT vs EDP vs Parfum/Elixir: Cómo Cambia el Rendimiento Real
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {CONCENTRATIONS.map((c, idx) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setActive(idx)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-bold transition ${
                  active === idx
                    ? "bg-[#5c2434] text-white"
                    : "border border-[#e8e0d4] bg-[#faf7f2] text-[#3b342e] hover:border-[#9a6f0a]"
                }`}
              >
                {c.key === "PARFUM" ? "Parfum / Elixir" : c.key}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 grid gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-3 gap-3 lg:col-span-6">
            <div className="rounded-2xl border border-[#e8e0d4] bg-[#faf7f2] p-4">
              <p className="font-mono text-[10px] uppercase text-[#786e65]">Aceite aromático</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#5c2434]">
                {item.oilPct}
              </p>
            </div>
            <div className="rounded-2xl border border-[#e8e0d4] bg-[#faf7f2] p-4">
              <p className="font-mono text-[10px] uppercase text-[#786e65]">Duración media</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#171412]">
                {item.hours}
              </p>
            </div>
            <div className="rounded-2xl border border-[#e8e0d4] bg-[#faf7f2] p-4">
              <p className="font-mono text-[10px] uppercase text-[#786e65]">Sprays óptimos</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#9a6f0a]">
                {item.sprays}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e8e0d4] bg-white p-5 lg:col-span-6">
            <div>
              <h3 className="font-display text-lg font-extrabold text-[#171412]">{item.name}</h3>
              <p className="mt-2 text-sm text-[#4f463f]">
                <strong>Ideal para:</strong> {item.idealFor}
              </p>
              <p className="mt-1.5 text-sm text-[#4f463f]">
                <strong>Rendimiento real:</strong> {item.efficiency}
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() =>
                  scrollToCalculator({
                    name: item.name,
                    concentration: item.key,
                    spraysPerSession: item.presetSprays,
                  })
                }
                className="rounded-xl bg-[#171412] px-4 py-2 text-xs font-bold text-[#f7ebd2] transition hover:bg-[#9a6f0a]"
              >
                Simular {item.name} en la Calculadora →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
