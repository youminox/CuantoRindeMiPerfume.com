import type { Metadata } from "next";
import Link from "next/link";
import PerfumeYieldCalculator from "@/components/PerfumeYieldCalculator";
import ConcentrationCompareBlock from "@/components/ConcentrationCompareBlock";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Calculadora de Rendimiento de Perfumes: Sprays, Meses y Costo por Uso",
  description:
    "Estima cuántas pulverizaciones tiene un perfume de 30 ml, 50 ml, 100 ml o 200 ml, cuántos meses dura según tus aplicaciones diarias y su costo exacto por spray.",
  alternates: {
    canonical: `${SITE_URL}/calculadora/`,
  },
  robots: { index: true, follow: true },
};

const REFERENCE_ROWS = [
  ["Decant 5 ml", "~55 – 65 sprays", "12 – 15 días", "Viajes en avión (TSA) y pruebas previas"],
  ["Travel Spray 10 ml", "~110 – 125 sprays", "25 – 30 días", "Reaplicación diaria en oficina o mochila"],
  ["Frasco 30 ml", "~310 – 350 sprays", "2,5 – 3,5 meses", "Perfumes estacionales o colecciones amplias"],
  ["Frasco 50 ml", "~520 – 580 sprays", "4,5 – 6 meses", "Fragancias nocturnas o de clima frío"],
  ["Frasco 100 ml", "~1.000 – 1.150 sprays", "8 – 12 meses", "Mejor equilibrio general precio / vida útil"],
  ["Formato Ahorro 200 ml", "~2.000 – 2.300 sprays", "18 – 24 meses", "Perfume firma diario (hasta −35% costo/ml)"],
];

export default function CalculadoraPage() {
  return (
    <div className="pb-16">
      <header className="atelier-stage py-10 sm:py-14">
        <div className="atelier-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-4xl">
          <nav
            className="flex items-center gap-2 font-mono text-xs text-[#b9afa3]"
            aria-label="Migas de pan"
          >
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#f7ebd2]">Calculadora de Rendimiento</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Calculadora de Rendimiento y Costo por Aplicación de Perfumes
          </h1>
          <p className="mt-3 text-base text-[#d6cec4]">
            Herramienta gratuita de {SITE_DOMAIN} para calcular sprays totales, duración en meses y
            costo exacto por pulverización según el tamaño del frasco y el volumen de tu atomizador.
          </p>
        </div>
      </header>

      <PerfumeYieldCalculator />

      <section className="wrap py-8">
        <h2 className="font-display text-2xl font-extrabold text-[#171412]">
          Tabla Maestra de Equivalencias: Mililitros a Pulverizaciones (4 sprays/día)
        </h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-[#e8e0d4] bg-white shadow-sm">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#171412] text-xs uppercase tracking-wider text-[#f7ebd2]">
              <tr>
                <th className="px-4 py-3 font-mono">Presentación</th>
                <th className="px-4 py-3 font-mono">Sprays estimados</th>
                <th className="px-4 py-3 font-mono">Duración (4 sprays/día)</th>
                <th className="px-4 py-3 font-mono">Recomendación de compra</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efe8dc]">
              {REFERENCE_ROWS.map((r, i) => (
                <tr key={r[0]} className={i % 2 === 1 ? "bg-[#fcfaf6]" : "bg-white"}>
                  <td className="px-4 py-3 font-bold text-[#171412]">{r[0]}</td>
                  <td className="px-4 py-3 font-mono text-[#5c2434]">{r[1]}</td>
                  <td className="px-4 py-3 font-mono text-[#9a6f0a]">{r[2]}</td>
                  <td className="px-4 py-3 text-[#4f463f]">{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ConcentrationCompareBlock />

      <section className="wrap mt-6 grid gap-6 lg:grid-cols-2">
        <AmazonProductCard item={FEATURED_AMAZON_CATALOG["rendimiento-pulverizaciones-y-calculadora"]} />
        <AmazonProductCard item={FEATURED_AMAZON_CATALOG["decants-atomizadores-y-conservacion"]} />
      </section>
    </div>
  );
}
