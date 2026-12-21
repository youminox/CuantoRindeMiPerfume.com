"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import { PREFILL_CALC_EVENT, type PerfumeCalcPresetPayload } from "@/lib/chat-constants";

type ConcentrationKey = "EDC" | "EDT" | "EDP" | "PARFUM" | "MIST";
type CurrencyCode = "EUR" | "USD" | "MXN" | "COP" | "PEN" | "CLP";

const CURRENCIES: Record<CurrencyCode, { symbol: string; label: string; decimals: number }> = {
  EUR: { symbol: "€", label: "EUR (€ España)", decimals: 2 },
  USD: { symbol: "$", label: "USD ($ USA / LatAm)", decimals: 2 },
  MXN: { symbol: "MX$", label: "MXN ($ México)", decimals: 2 },
  COP: { symbol: "COP$", label: "COP ($ Colombia)", decimals: 0 },
  PEN: { symbol: "S/", label: "PEN (S/ Perú)", decimals: 2 },
  CLP: { symbol: "CLP$", label: "CLP ($ Chile)", decimals: 0 },
};

const CONCENTRATION_INFO: Record<
  ConcentrationKey,
  { label: string; oils: string; suggestedSprays: number; longevity: string }
> = {
  EDC: {
    label: "Eau de Cologne (EDC)",
    oils: "2% – 5%",
    suggestedSprays: 7,
    longevity: "2 a 3 horas",
  },
  EDT: {
    label: "Eau de Toilette (EDT)",
    oils: "5% – 15%",
    suggestedSprays: 5,
    longevity: "4 a 6 horas",
  },
  EDP: {
    label: "Eau de Parfum (EDP)",
    oils: "15% – 20%",
    suggestedSprays: 4,
    longevity: "6 a 9 horas",
  },
  PARFUM: {
    label: "Parfum / Extrait / Elixir",
    oils: "20% – 40%",
    suggestedSprays: 2,
    longevity: "9 a 14+ horas",
  },
  MIST: {
    label: "Body Mist / Bruma Corporal",
    oils: "1% – 3%",
    suggestedSprays: 8,
    longevity: "2 a 4 horas",
  },
};

const ATOMIZER_PRESETS = [
  { label: "Bruma fina / Nicho (0,07 ml)", value: 0.07 },
  { label: "Estándar Diseñador (0,09 ml)", value: 0.09 },
  { label: "Presurizado / Árabe / Dior (0,12 ml)", value: 0.12 },
  { label: "Atomizador Viaje / Decant (0,08 ml)", value: 0.08 },
];

const BOTTLE_SIZES = [5, 10, 30, 50, 75, 100, 125, 150, 200];

const PERFUME_PRESETS: Array<
  PerfumeCalcPresetPayload & {
    tag: string;
    queryES: string;
    queryUS: string;
  }
> = [
  {
    name: "Dior Sauvage EDP 100 ml",
    tag: "Presurizado · 0,11 ml",
    bottleMl: 100,
    remainingPct: 100,
    mlPerSpray: 0.11,
    concentration: "EDP",
    spraysPerSession: 4,
    sessionsPerDay: 1,
    daysPerWeek: 5,
    price: 118,
    currency: "EUR",
    queryES: "Dior Sauvage Eau de Parfum 100 ml",
    queryUS: "Dior Sauvage Eau de Parfum 100 ml",
  },
  {
    name: "Lattafa Khamrah 100 ml",
    tag: "Árabe Bestia · 3 sprays",
    bottleMl: 100,
    remainingPct: 100,
    mlPerSpray: 0.11,
    concentration: "EDP",
    spraysPerSession: 3,
    sessionsPerDay: 1,
    daysPerWeek: 4,
    price: 34,
    currency: "EUR",
    queryES: "Lattafa Khamrah Eau de Parfum 100 ml",
    queryUS: "Lattafa Khamrah Eau de Parfum 100 ml",
  },
  {
    name: "Bleu de Chanel EDP 100 ml",
    tag: "Oficina · 4 sprays",
    bottleMl: 100,
    remainingPct: 100,
    mlPerSpray: 0.09,
    concentration: "EDP",
    spraysPerSession: 4,
    sessionsPerDay: 1,
    daysPerWeek: 5,
    price: 138,
    currency: "EUR",
    queryES: "Bleu de Chanel Eau de Parfum 100 ml",
    queryUS: "Bleu de Chanel Eau de Parfum 100 ml",
  },
  {
    name: "CH Good Girl EDP 80 ml",
    tag: "Mujer · 3 sprays",
    bottleMl: 80,
    remainingPct: 100,
    mlPerSpray: 0.09,
    concentration: "EDP",
    spraysPerSession: 3,
    sessionsPerDay: 1,
    daysPerWeek: 5,
    price: 96,
    currency: "EUR",
    queryES: "Carolina Herrera Good Girl Eau de Parfum 80 ml",
    queryUS: "Carolina Herrera Good Girl Eau de Parfum 80 ml",
  },
  {
    name: "Versace Eros EDP 200 ml",
    tag: "Formato Ahorro 200 ml",
    bottleMl: 200,
    remainingPct: 100,
    mlPerSpray: 0.095,
    concentration: "EDP",
    spraysPerSession: 4,
    sessionsPerDay: 1,
    daysPerWeek: 6,
    price: 105,
    currency: "EUR",
    queryES: "Versace Eros Eau de Parfum 200 ml",
    queryUS: "Versace Eros Eau de Parfum 200 ml",
  },
  {
    name: "Decant Travalo 5 ml",
    tag: "Viaje TSA · 5 sprays/día",
    bottleMl: 5,
    remainingPct: 100,
    mlPerSpray: 0.08,
    concentration: "EDP",
    spraysPerSession: 5,
    sessionsPerDay: 1,
    daysPerWeek: 7,
    price: 15,
    currency: "EUR",
    queryES: "Travalo Classic HD atomizador perfume 5 ml",
    queryUS: "Travalo Classic HD refillable perfume atomizer 5ml",
  },
];

function formatMoney(val: number, cur: CurrencyCode): string {
  const cfg = CURRENCIES[cur];
  const rounded = cfg.decimals === 0 ? Math.round(val) : Number(val.toFixed(cfg.decimals));
  return `${cfg.symbol}${rounded.toLocaleString("es-ES", {
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals,
  })}`;
}

export default function PerfumeYieldCalculator() {
  const [selectedPresetName, setSelectedPresetName] = useState<string>("Personalizado");
  const [bottleMl, setBottleMl] = useState<number>(100);
  const [remainingPct, setRemainingPct] = useState<number>(100);
  const [mlPerSpray, setMlPerSpray] = useState<number>(0.09);
  const [concentration, setConcentration] = useState<ConcentrationKey>("EDP");
  const [spraysPerSession, setSpraysPerSession] = useState<number>(4);
  const [sessionsPerDay, setSessionsPerDay] = useState<number>(1);
  const [daysPerWeek, setDaysPerWeek] = useState<number>(5);
  const [price, setPrice] = useState<number>(85);
  const [currency, setCurrency] = useState<CurrencyCode>("EUR");

  const applyPreset = (p: PerfumeCalcPresetPayload) => {
    if (p.name) setSelectedPresetName(p.name);
    if (p.bottleMl) setBottleMl(p.bottleMl);
    if (p.remainingPct) setRemainingPct(p.remainingPct);
    if (p.mlPerSpray) setMlPerSpray(p.mlPerSpray);
    if (p.concentration) setConcentration(p.concentration);
    if (p.spraysPerSession) setSpraysPerSession(p.spraysPerSession);
    if (p.sessionsPerDay) setSessionsPerDay(p.sessionsPerDay);
    if (p.daysPerWeek) setDaysPerWeek(p.daysPerWeek);
    if (typeof p.price === "number") setPrice(p.price);
    if (p.currency) setCurrency(p.currency);
  };

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("crmp_calc_preset");
      if (saved) {
        applyPreset(JSON.parse(saved) as PerfumeCalcPresetPayload);
        sessionStorage.removeItem("crmp_calc_preset");
      }
    } catch {
      // ignore storage errors
    }

    const onPreset = (ev: Event) => {
      const custom = ev as CustomEvent<PerfumeCalcPresetPayload>;
      if (custom?.detail) applyPreset(custom.detail);
    };
    window.addEventListener(PREFILL_CALC_EVENT, onPreset);
    return () => window.removeEventListener(PREFILL_CALC_EVENT, onPreset);
  }, []);

  const calc = useMemo(() => {
    const safeMl = Math.max(1, bottleMl);
    const availableMl = (safeMl * Math.max(5, Math.min(100, remainingPct))) / 100;
    const safeMlPerSpray = Math.max(0.05, Math.min(0.2, mlPerSpray));
    const totalSpraysFull = Math.round(safeMl / safeMlPerSpray);
    const totalSpraysRemaining = Math.round(availableMl / safeMlPerSpray);

    const spraysPerActiveDay = Math.max(1, spraysPerSession * sessionsPerDay);
    const activeDaysTotal = totalSpraysRemaining / spraysPerActiveDay;
    const calendarDaysTotal = activeDaysTotal * (7 / Math.max(1, daysPerWeek));
    const monthsTotal = calendarDaysTotal / 30.4375;
    const yearsTotal = calendarDaysTotal / 365.25;

    const finishDate = new Date();
    finishDate.setDate(finishDate.getDate() + Math.round(calendarDaysTotal));
    const finishLabel = finishDate.toLocaleDateString("es-ES", {
      month: "short",
      year: "numeric",
    });

    const safePrice = Math.max(0, price);
    const costPerMl = safePrice / safeMl;
    const costPerSpray = safePrice / Math.max(1, totalSpraysFull);
    const costPerWear = costPerSpray * spraysPerActiveDay;
    const avgSpraysPerMonth = (spraysPerActiveDay * daysPerWeek * 52.14) / 12;
    const costPerMonth = costPerSpray * avgSpraysPerMonth;

    // Oxidation warning if bottle lasts > 48 months
    const oxidationRisk = monthsTotal > 48;
    // Compare 200 ml value efficiency
    const estimated200SavingsPct = bottleMl <= 50 ? 38 : bottleMl <= 100 ? 28 : 0;

    return {
      availableMl,
      totalSpraysFull,
      totalSpraysRemaining,
      spraysPerActiveDay,
      activeDaysTotal: Math.round(activeDaysTotal),
      calendarDaysTotal: Math.round(calendarDaysTotal),
      monthsTotal,
      yearsTotal,
      finishLabel,
      costPerMl,
      costPerSpray,
      costPerWear,
      costPerMonth,
      oxidationRisk,
      estimated200SavingsPct,
    };
  }, [
    bottleMl,
    remainingPct,
    mlPerSpray,
    spraysPerSession,
    sessionsPerDay,
    daysPerWeek,
    price,
  ]);

  const activePresetMeta =
    PERFUME_PRESETS.find((p) => p.name === selectedPresetName) || PERFUME_PRESETS[0];

  return (
    <section id="calculadora" className="wrap py-16 sm:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
            Simulador Interactivo de Rendimiento
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171412] sm:text-4xl">
            Calculadora: ¿Cuánto Rinde Mi Perfume y Cuánto Cuesta Cada Spray?
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#574e47] sm:text-base">
            Ajusta el tamaño de tu frasco, tipo de atomizador y aplicaciones semanales o carga un
            perfume real en 1 clic para conocer su duración exacta y costo por puesta.
          </p>
        </div>
      </div>

      {/* 1-Click Real Perfume Presets */}
      <div className="mb-6 flex flex-wrap gap-2">
        {PERFUME_PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => applyPreset(p)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
              selectedPresetName === p.name
                ? "border-[#171412] bg-[#171412] text-[#f7ebd2]"
                : "border-[#e0d6c6] bg-white text-[#3b342e] hover:border-[#9a6f0a] hover:text-[#9a6f0a]"
            }`}
          >
            {p.name} <span className="opacity-70">· {p.tag}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="perfume-card p-6 sm:p-8 lg:col-span-7">
          <div className="grid gap-6 sm:grid-cols-2">
            {/* Bottle size */}
            <div className="sm:col-span-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[#574e47]">
                  1. Presentación del frasco (ml)
                </label>
                <span className="font-mono text-sm font-extrabold text-[#9a6f0a]">
                  {bottleMl} ml
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {BOTTLE_SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => {
                      setSelectedPresetName("Personalizado");
                      setBottleMl(sz);
                    }}
                    className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-bold transition ${
                      bottleMl === sz
                        ? "border-[#5c2434] bg-[#5c2434] text-white"
                        : "border-[#e8e0d4] bg-[#faf7f2] text-[#3b342e] hover:border-[#9a6f0a]"
                    }`}
                  >
                    {sz} ml
                  </button>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-3">
                <input
                  type="range"
                  min={2}
                  max={250}
                  step={1}
                  value={bottleMl}
                  onChange={(e) => {
                    setSelectedPresetName("Personalizado");
                    setBottleMl(Number(e.target.value));
                  }}
                  className="w-full accent-[#9a6f0a]"
                  aria-label="Mililitros personalizados"
                />
                <input
                  type="number"
                  min={1}
                  max={1000}
                  value={bottleMl}
                  onChange={(e) => setBottleMl(Math.max(1, Number(e.target.value) || 1))}
                  className="w-20 rounded-xl border border-[#e0d6c6] bg-[#faf7f2] px-2.5 py-1.5 font-mono text-xs font-bold text-[#171412]"
                />
              </div>
            </div>

            {/* Remaining level */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[#574e47]">
                  Nivel actual del frasco
                </label>
                <span className="font-mono text-xs font-bold text-[#171412]">
                  {remainingPct}% ({calc.availableMl.toFixed(1)} ml)
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                step={5}
                value={remainingPct}
                onChange={(e) => setRemainingPct(Number(e.target.value))}
                className="mt-3 w-full accent-[#5c2434]"
              />
            </div>

            {/* Concentration */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#574e47]">
                Concentración
              </label>
              <select
                value={concentration}
                onChange={(e) => {
                  const next = e.target.value as ConcentrationKey;
                  setConcentration(next);
                  setSpraysPerSession(CONCENTRATION_INFO[next].suggestedSprays);
                }}
                className="mt-2 w-full rounded-xl border border-[#e0d6c6] bg-[#faf7f2] px-3 py-2 text-xs font-semibold text-[#171412]"
              >
                {Object.entries(CONCENTRATION_INFO).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label} ({v.oils})
                  </option>
                ))}
              </select>
              <p className="mt-1 font-mono text-[11px] text-[#786e65]">
                Sugerido: {CONCENTRATION_INFO[concentration].suggestedSprays} sprays · Duración media:{" "}
                {CONCENTRATION_INFO[concentration].longevity}
              </p>
            </div>

            {/* Atomizer volume */}
            <div className="sm:col-span-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[#574e47]">
                  2. Volumen por pulverización (tipo de atomizador)
                </label>
                <span className="font-mono text-xs font-extrabold text-[#9a6f0a]">
                  {mlPerSpray.toFixed(2)} ml / spray ({Math.round(1 / mlPerSpray)} sprays/ml)
                </span>
              </div>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ATOMIZER_PRESETS.map((ap) => (
                  <button
                    key={ap.label}
                    type="button"
                    onClick={() => setMlPerSpray(ap.value)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                      Math.abs(mlPerSpray - ap.value) < 0.005
                        ? "border-[#9a6f0a] bg-[#f7ebd2]/60 text-[#171412]"
                        : "border-[#e8e0d4] bg-[#faf7f2] text-[#4f463f] hover:border-[#9a6f0a]"
                    }`}
                  >
                    {ap.label}
                  </button>
                ))}
              </div>
              <input
                type="range"
                min={0.05}
                max={0.18}
                step={0.005}
                value={mlPerSpray}
                onChange={(e) => setMlPerSpray(Number(e.target.value))}
                className="mt-3 w-full accent-[#9a6f0a]"
                aria-label="Mililitros por spray"
              />
            </div>

            {/* Sprays per session */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[#574e47]">
                  3. Sprays por puesta
                </label>
                <span className="font-mono text-sm font-extrabold text-[#171412]">
                  {spraysPerSession} sprays
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={15}
                step={1}
                value={spraysPerSession}
                onChange={(e) => setSpraysPerSession(Number(e.target.value))}
                className="mt-2 w-full accent-[#5c2434]"
              />
            </div>

            {/* Reapplications per day */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[#574e47]">
                  Aplicaciones al día
                </label>
                <span className="font-mono text-sm font-extrabold text-[#171412]">
                  {sessionsPerDay}x / día
                </span>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setSessionsPerDay(n)}
                    className={`rounded-xl border py-1.5 font-mono text-xs font-bold transition ${
                      sessionsPerDay === n
                        ? "border-[#171412] bg-[#171412] text-[#f7ebd2]"
                        : "border-[#e8e0d4] bg-[#faf7f2] text-[#3b342e]"
                    }`}
                  >
                    {n === 1 ? "1 (Sin reaplicar)" : `${n} veces`}
                  </button>
                ))}
              </div>
            </div>

            {/* Days per week */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[#574e47]">
                  Días de uso por semana
                </label>
                <span className="font-mono text-sm font-extrabold text-[#171412]">
                  {daysPerWeek} días/sem
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={7}
                step={1}
                value={daysPerWeek}
                onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                className="mt-2 w-full accent-[#9a6f0a]"
              />
            </div>

            {/* Price & Currency */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#574e47]">
                4. Precio del perfume y divisa
              </label>
              <div className="mt-2 flex gap-2">
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="rounded-xl border border-[#e0d6c6] bg-[#faf7f2] px-2.5 py-2 font-mono text-xs font-bold text-[#171412]"
                >
                  {Object.entries(CURRENCIES).map(([code, c]) => (
                    <option key={code} value={code}>
                      {code} ({c.symbol})
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={price}
                  onChange={(e) => setPrice(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-xl border border-[#e0d6c6] bg-[#faf7f2] px-3 py-2 font-mono text-sm font-bold text-[#171412]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live Output Panel */}
        <div className="flex flex-col justify-between rounded-3xl bg-[#171412] p-6 text-[#faf7f2] shadow-xl sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#e2b453]">
                Resultado en Tiempo Real
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] text-[#f7ebd2]">
                {selectedPresetName}
              </span>
            </div>

            <div className="mt-5 rounded-2xl border border-[#c8962e]/35 bg-gradient-to-br from-[#2a211b] to-[#1e1714] p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#d6cec4]">
                Duración estimada del frasco
              </p>
              <p className="mt-1 font-display text-4xl font-extrabold text-[#f7ebd2]">
                {calc.monthsTotal >= 24
                  ? `${calc.yearsTotal.toFixed(1)} años`
                  : calc.monthsTotal >= 1.5
                  ? `${calc.monthsTotal.toFixed(1)} meses`
                  : `${calc.calendarDaysTotal} días`}
              </p>
              <p className="mt-1.5 text-xs text-[#c7bdb2]">
                {calc.calendarDaysTotal.toLocaleString("es-ES")} días calendario ({calc.activeDaysTotal}{" "}
                días reales de uso) · Se terminaría aprox. en{" "}
                <strong className="text-white">{calc.finishLabel}</strong>.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <p className="font-mono text-[10px] uppercase text-[#b9afa3]">
                  Pulverizaciones disponibles
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-white">
                  {calc.totalSpraysRemaining.toLocaleString("es-ES")}
                </p>
                <p className="text-[11px] text-[#9c9184]">
                  {calc.spraysPerActiveDay} sprays cada día de uso
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <p className="font-mono text-[10px] uppercase text-[#b9afa3]">Costo por spray</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#e2b453]">
                  {formatMoney(calc.costPerSpray, currency)}
                </p>
                <p className="text-[11px] text-[#9c9184]">
                  {formatMoney(calc.costPerMl, currency)} por ml
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <p className="font-mono text-[10px] uppercase text-[#b9afa3]">Costo por puesta</p>
                <p className="mt-1 font-display text-xl font-extrabold text-white">
                  {formatMoney(calc.costPerWear, currency)}
                </p>
                <p className="text-[11px] text-[#9c9184]">Por jornada completa</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <p className="font-mono text-[10px] uppercase text-[#b9afa3]">Gasto mensual</p>
                <p className="mt-1 font-display text-xl font-extrabold text-white">
                  {formatMoney(calc.costPerMonth, currency)}
                </p>
                <p className="text-[11px] text-[#9c9184]">Prorrateado al ritmo actual</p>
              </div>
            </div>

            {calc.oxidationRisk ? (
              <div className="mt-4 rounded-2xl border border-amber-400/40 bg-amber-500/15 p-3.5 text-xs text-amber-100">
                <strong>⚠️ Alerta de conservación (PAO &gt; 4 años):</strong> A este ritmo tu frasco
                tardará más de 48 meses en acabarse. Guárdalo en su caja lejos del baño y la luz UV
                (o considera un frasco de 30–50 ml para que las notas cítricas no se oxiden).
              </div>
            ) : calc.estimated200SavingsPct > 0 ? (
              <div className="mt-4 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-100">
                <strong>💡 Ahorro inteligente:</strong> Si este es tu perfume firma diario, saltar al
                formato ahorro de 200 ml o recarga Refill suele reducir tu costo por spray en ~
                {calc.estimated200SavingsPct}%.
              </div>
            ) : null}
          </div>

          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="mb-2 text-xs text-[#c7bdb2]">
              Consulta precio actualizado en Amazon para comparar el costo por ml:
            </p>
            <AmazonButton
              queryES={activePresetMeta.queryES}
              queryUS={activePresetMeta.queryUS}
              label={`Ver ${selectedPresetName === "Personalizado" ? "perfumes" : selectedPresetName} en Amazon`}
              compact
            />
          </div>
        </div>
      </div>
    </section>
  );
}
