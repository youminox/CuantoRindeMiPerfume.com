import type { Metadata } from "next";
import Link from "next/link";
import PerfumeEditorialHero from "@/components/PerfumeEditorialHero";
import PerfumeYieldCalculator from "@/components/PerfumeYieldCalculator";
import ConcentrationCompareBlock from "@/components/ConcentrationCompareBlock";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Calculadora de Rendimiento de Perfumes, Sprays y Guías`,
  description:
    "Calcula cuántos meses y pulverizaciones rinde tu perfume y su costo por aplicación, y compara perfumes originales, árabes, económicos y de lujo en Amazon.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: { index: true, follow: true },
};

const TICKER_ROW_1 = [
  "1 ml = 10 a 12 sprays estándar · Frasco 100 ml ≈ 1.000 a 1.150 pulverizaciones",
  "EDT (5–15%) · EDP (15–20%) · Parfum / Extrait / Elixir (20–40%)",
  "Atomizador presurizado (Dior / árabes): 0,11–0,13 ml por spray",
  "Formato ahorro 200 ml o Refill: reduce hasta un 35% el costo por aplicación",
  "Conservación óptima: 15–20 °C en oscuridad (jamás en el cuarto de baño)",
  "Equipaje de mano TSA / AENA: frascos de hasta 100 ml o decants de 5–10 ml",
];

const TICKER_ROW_2 = [
  "Dior Sauvage EDP & Elixir · Bleu de Chanel · Coco Mademoiselle · J'adore",
  "Versace Eros & Dylan Blue · Carolina Herrera Good Girl & 212 VIP Black",
  "Lattafa Khamrah, Asad, Yara & Eclaire · Armaf Club de Nuit Intense Man",
  "Afnan 9pm & Turathi Blue · Al Haramain Amber Oud · Rasasi Hawas",
  "YSL Libre & Y EDP · JPG Le Male Elixir · Nautica Voyage · Montblanc Explorer",
  "Travalo Classic HD 5 ml · Amazon.es (España) y Amazon.com (USA / LatAm)",
];

const COMMON_MISTAKES = [
  {
    mistake: "Guardar tus perfumes en el estante del cuarto de baño",
    impact: "Oxida las notas cítricas en menos de 12 meses",
    fix: "El vapor caliente, la humedad y la luz artificial degradan el alcohol y los aceites esenciales. Guárdalos en un cajón o vitrina cerrada en el dormitorio.",
  },
  {
    mistake: "Frotar las muñecas al pulverizar el perfume",
    impact: "Destruye la salida y acorta la fijación",
    fix: "La fricción genera calor y acelera la evaporación de las moléculas volátiles. Pulveriza a 15 cm y deja secar al aire sobre piel hidratada.",
  },
  {
    mistake: "Aplicar 8 sprays de un Elixir o perfume árabe denso",
    impact: "Desperdicio de líquido y fatiga olfativa inmediata",
    fix: "En concentraciones Parfum/Elixir o bombas árabes como Lattafa Khamrah, 2 a 3 sprays bien ubicados rinden 10+ horas y duplican la vida del frasco.",
  },
  {
    mistake: "Comprar un frasco de 200 ml si rotas más de 10 perfumes",
    impact: "Tardará 5+ años en terminarse y puede ranciar",
    fix: "Usa nuestra calculadora arriba: reserva los 200 ml solo para tu fragancia firma diaria; para perfumes ocasionales o de invierno elige 50 ml o 100 ml.",
  },
  {
    mistake: "Rellenar decants de vidrio sin sellar la rosca",
    impact: "Pérdida del 20% por evaporación en el bolso",
    fix: "Aplica dos vueltas de cinta PTFE (teflón) en la rosca del vial o elige un atomizador hermético presurizado de carga inferior como Travalo Classic HD.",
  },
];

const HOME_FAQS = [
  {
    q: "¿Cuántas pulverizaciones (sprays) tiene un perfume de 100 ml?",
    a: "Un frasco de 100 ml con un atomizador estándar de diseñador (aprox. 0,09 ml por pulverización) ofrece alrededor de 1.100 sprays. Si el atomizador es presurizado o muy generoso (0,11–0,12 ml, común en Dior Sauvage o perfumes árabes), entregará entre 830 y 910 pulverizaciones reales.",
  },
  {
    q: "¿Cuánto tiempo dura un perfume de 100 ml usándolo todos los días?",
    a: "Usando 4 sprays al día todos los días (unos 0,36 ml diarios), un perfume de 100 ml rinde cerca de 275 días, es decir, unos 9 meses completos. Si lo usas 5 días a la semana para la oficina, superará los 12 meses de duración.",
  },
  {
    q: "¿Por qué conviene calcular el costo por aplicación en lugar de mirar solo el precio del frasco?",
    a: "Un Eau de Toilette económico de 25 € que exige 8 sprays y reaplicar al mediodía puede costar por jornada casi lo mismo que un Eau de Parfum o perfume árabe concentrado que solo necesita 3 pulverizaciones para durar toda la tarde.",
  },
  {
    q: "¿Cómo funcionan los enlaces a Amazon para España y Latinoamérica?",
    a: "Detectamos automáticamente tu región para abrir Amazon.es (España/Europa) o Amazon.com (Estados Unidos y Latinoamérica), e incluimos un botón en 1 clic en cada tarjeta para cambiar de tienda cuando prefieras.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  // STRICT RULE: ONLY currently published transactional articles with verified local < 100 KB .webp photos
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, number>();
  for (const a of published) {
    clusterCounts.set(a.cluster, (clusterCounts.get(a.cluster) || 0) + 1);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    inLanguage: "es",
    description:
      "Calculadora interactiva de duración, pulverizaciones y costo por aplicación de perfumes, junto con análisis y comparativas de fragancias originales, árabes, económicas y accesorios en Amazon.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* 1. Editorial Perfumery Hero */}
      <PerfumeEditorialHero publishedCount={published.length} />

      {/* 2. Dual-Direction 60fps Marquee (prunex1.com engine) */}
      <div className="border-b border-[#e8e0d4] bg-white py-5">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-sm font-bold text-[#171412]/85 sm:text-base"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rotate-45 rounded-[2px] bg-gradient-to-br from-[#5c2434] to-[#c8962e]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-3" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-mono text-xs font-semibold uppercase tracking-wider text-[#7a5407]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c8962e]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Interactive Perfume Yield & Cost-per-Spray Calculator */}
      <PerfumeYieldCalculator />

      {/* 4. MANDATORY VISUAL GALLERY: ONLY Flagship Transactional Articles WITH Verified < 100 KB .webp Photos */}
      {photoComparisons.length > 0 && (
        <section id="comparativas-destacadas" className="border-y border-[#e8e0d4] bg-white py-16 sm:py-20">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
                  Selección Visual Editorial · Fotografías Realistas
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171412] sm:text-4xl">
                  Rankings y Análisis Destacados de Perfumes en Amazon
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#574e47]">
                  Nuestras {photoComparisons.length} comparativas y reseñas comerciales principales
                  con datos reales de duración, sprays por frasco y enlaces actualizados a Amazon
                  España y América.
                </p>
              </div>
              <Link
                href="/guias/"
                className="rounded-full border border-[#171412] px-5 py-2.5 text-xs font-extrabold text-[#171412] transition hover:bg-[#171412] hover:text-[#f7ebd2]"
              >
                Ver todas las guías →
              </Link>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {photoComparisons.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  data-reveal
                  className="perfume-card group flex flex-col overflow-hidden"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#171412]">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#171412]/85 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f7ebd2] backdrop-blur-sm">
                      {item.transactionalSubtype
                        ? SUBTYPE_LABELS[item.transactionalSubtype]
                        : "Ranking"}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-display text-base font-extrabold leading-snug text-[#171412] group-hover:text-[#5c2434]">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#574e47]">
                        {item.metaDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#efe8dc] pt-3 font-mono text-[11px] text-[#786e65]">
                      <span>{item.readTime}</span>
                      <span className="font-bold text-[#9a6f0a]">Ver análisis →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Interactive Concentration Comparator */}
      <ConcentrationCompareBlock />

      {/* 6. 5 Common Mistakes That Waste Perfume */}
      <section className="wrap py-12 sm:py-16">
        <div className="mb-8">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#5c2434]">
            Ahorro y Conservación
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171412]">
            5 Errores Comunes que Acortan la Vida y Fijación de tu Perfume
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {COMMON_MISTAKES.map((m, idx) => (
            <div key={m.mistake} data-reveal className="perfume-card p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-extrabold text-[#9a6f0a]">
                  ERROR #{idx + 1}
                </span>
                <span className="rounded-full bg-rose-50 px-2.5 py-1 font-mono text-[10px] font-bold text-rose-800">
                  {m.impact}
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg font-extrabold text-[#171412]">
                {m.mistake}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4f463f]">{m.fix}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. 8 Thematic Silos Explorer */}
      <section className="border-y border-[#e8e0d4] bg-white py-16">
        <div className="wrap">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
            Arquitectura Temática Completa
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171412]">
            Explora los 8 Pilares de Perfumería y Rendimiento
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                data-reveal
                className="perfume-card flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{c.icon}</span>
                    <span className="rounded-full bg-[#faf7f2] px-2.5 py-1 font-mono text-[11px] font-bold text-[#5c2434]">
                      {clusterCounts.get(c.id) || 0} guías
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-[#171412]">
                    {c.shortName}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#574e47]">{c.tagline}</p>
                </div>
                <span className="mt-4 font-mono text-xs font-bold text-[#9a6f0a]">
                  Explorar categoría →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Featured Amazon Star Catalog */}
      <section className="wrap py-16">
        <div className="mb-8">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
            Catálogo Seleccionado en Amazon España y América
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171412]">
            Perfumes y Accesorios con Mejor Costo por Pulverización
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <AmazonProductCard item={FEATURED_AMAZON_CATALOG["perfumes-arabes-hombre-y-mujer"]} />
          <AmazonProductCard item={FEATURED_AMAZON_CATALOG["decants-atomizadores-y-conservacion"]} />
        </div>
      </section>

      {/* 9. Featured Informational Guides */}
      {featuredInfo.length > 0 && (
        <section className="border-t border-[#e8e0d4] bg-white py-16">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#5c2434]">
                  Academia de Perfumería
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171412]">
                  Guías Prácticas de Duración, Fijación y Conservación
                </h2>
              </div>
              <Link href="/guias/" className="text-sm font-bold text-[#5c2434] hover:underline">
                Ver índice completo →
              </Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuredInfo.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  className="perfume-card flex flex-col justify-between p-5"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6f0a]">
                      Guía Educativa
                    </span>
                    <h3 className="mt-2 font-display text-lg font-extrabold text-[#171412]">
                      {info.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-[#574e47]">
                      {info.metaDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-[#786e65]">
                    <span>{info.readTime}</span>
                    <span className="font-bold text-[#5c2434]">Leer guía →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. Home FAQs */}
      <section className="wrap py-16">
        <div className="mx-auto max-w-3xl">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
            Dudas Frecuentes
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#171412]">
            Preguntas Clave sobre el Rendimiento de tus Perfumes
          </h2>
          <div className="mt-6 space-y-3">
            {HOME_FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-[#e8e0d4] bg-white p-5 open:border-[#c8962e]"
              >
                <summary className="cursor-pointer list-none font-display text-base font-bold text-[#171412] flex items-center justify-between gap-4">
                  <span>{f.q}</span>
                  <span className="font-mono text-lg text-[#9a6f0a] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#4f463f]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
