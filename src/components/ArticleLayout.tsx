import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import {
  slugifyHeading,
  SUBTYPE_LABELS,
  type ArticleCardDTO,
  type ArticleData,
  type ArticleTable,
} from "@/lib/types";

function DataTable({ table }: { table: ArticleTable }) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-[#e8e0d4] bg-white shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        {table.caption && (
          <caption className="border-b border-[#efe8dc] bg-[#faf7f2] px-4 py-2.5 text-left font-mono text-xs font-semibold text-[#574e47]">
            {table.caption}
          </caption>
        )}
        <thead className="bg-[#171412] text-xs uppercase tracking-wider text-[#f7ebd2]">
          <tr>
            {table.headers.map((h) => (
              <th key={h} className="whitespace-nowrap px-4 py-3 font-mono font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#efe8dc]">
          {table.rows.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 1 ? "bg-[#fcfaf6]" : "bg-white"}>
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={`px-4 py-3 text-[#3b342e] ${
                    ci === 0 ? "font-semibold text-[#171412]" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleLayout({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
}) {
  const cluster = getClusterById(article.cluster);
  const hasPhoto =
    article.type === "transactional" && article.requiresImage && Boolean(article.image);
  const fallbackAmazon =
    FEATURED_AMAZON_CATALOG[article.cluster] ||
    FEATURED_AMAZON_CATALOG["rendimiento-pulverizaciones-y-calculadora"];

  const tocItems: Array<{ id: string; label: string }> = [];
  if (article.type === "transactional" && article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.type === "transactional" && article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.transactionalSubtype === "single-product"
          ? "Análisis del perfume y alternativas"
          : article.transactionalSubtype === "vs-comparison"
          ? "Comparativa de los modelos enfrentados"
          : "Análisis de los perfumes y productos recomendados",
    });
  }
  for (const s of article.sections || []) {
    if ((s.level || 2) === 2) {
      tocItems.push({ id: s.id || slugifyHeading(s.heading), label: s.heading });
    }
  }
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      ...(cluster
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: cluster.shortName,
              item: `${SITE_URL}/${cluster.id}/`,
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: cluster ? 3 : 2,
        name: article.title,
        item: canonicalUrl,
      },
    ],
  };

  const articleJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    inLanguage: "es",
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    mainEntityOfPage: canonicalUrl,
    author: {
      "@type": "Organization",
      name: `Equipo Editorial de ${SITE_DOMAIN}`,
      url: `${SITE_URL}/sobre-nosotros/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
  };
  if (hasPhoto && article.image) {
    articleJsonLd.image = [`${SITE_URL}${article.image}`];
  }

  const itemListJsonLd =
    article.type === "transactional" && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <div className="pb-16">
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {itemListJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      )}

      {/* Dual Variant Header: Photo (20 Flagship Transactional) vs Clean Editorial Typographic (Rest) */}
      <header className="atelier-stage py-10 sm:py-14">
        <div className="atelier-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav
            className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#b9afa3]"
            aria-label="Migas de pan"
          >
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            {cluster && (
              <>
                <Link href={`/${cluster.id}/`} className="hover:text-white">
                  {cluster.shortName}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="truncate text-[#f7ebd2]">{article.title}</span>
          </nav>

          <div
            className={`mt-6 grid gap-8 ${
              hasPhoto ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"
            }`}
          >
            <div className={hasPhoto ? "lg:col-span-7" : ""}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#c8962e]/50 bg-[#c8962e]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f7ebd2]">
                  {article.type === "transactional" && article.transactionalSubtype
                    ? SUBTYPE_LABELS[article.transactionalSubtype]
                    : "Guía Experta de Perfumería"}
                </span>
                {cluster && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-[#e8dfd4]">
                    {cluster.icon} {cluster.shortName}
                  </span>
                )}
                <span className="font-mono text-xs text-[#b9afa3]">{article.readTime}</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                {article.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#d6cec4]">
                {article.metaDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 font-mono text-xs text-[#b9afa3]">
                <span>Por Equipo Editorial de {SITE_DOMAIN}</span>
                <span>·</span>
                <time dateTime={article.publishedAt}>
                  Actualizado: {article.updatedAt || article.publishedAt}
                </time>
                <span>·</span>
                <span>{article.wordCount} palabras</span>
              </div>

              {article.perfumeSpecBadge && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {article.perfumeSpecBadge.concentration && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Concentración:{" "}
                      <strong className="text-[#f7ebd2]">
                        {article.perfumeSpecBadge.concentration}
                      </strong>
                    </span>
                  )}
                  {article.perfumeSpecBadge.longevityHours && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Duración:{" "}
                      <strong className="text-[#e2b453]">
                        {article.perfumeSpecBadge.longevityHours}
                      </strong>
                    </span>
                  )}
                  {article.perfumeSpecBadge.spraysRecommended && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Sprays recomendados:{" "}
                      <strong>{article.perfumeSpecBadge.spraysRecommended}</strong>
                    </span>
                  )}
                </div>
              )}
            </div>

            {hasPhoto && article.image && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#1d1815] shadow-2xl">
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    className="h-auto w-full object-cover"
                    fetchPriority="high"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Sidebar */}
      <div className="wrap mt-10 grid gap-10 lg:grid-cols-12">
        <article className="prose-crmp lg:col-span-8">
          {/* Transparent Affiliate Notice */}
          <div className="mb-6 rounded-2xl border border-[#e8e0d4] bg-[#f4efe6] px-4 py-3 text-xs text-[#574e47]">
            <strong>Transparencia editorial:</strong> Como Afiliados de Amazon (España y
            América), recibimos una pequeña comisión si adquieres perfumes o accesorios desde
            nuestros enlaces sin coste adicional para ti.{" "}
            <Link href="/aviso-de-afiliados/" className="font-semibold underline hover:text-[#171412]">
              Ver aviso de afiliados
            </Link>
            .
          </div>

          {/* Direct Answer / Quick Verdict Box (Featured Snippet Target) */}
          <div className="mb-8 rounded-3xl border-l-4 border-[#9a6f0a] bg-white p-6 shadow-sm">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
              {article.type === "transactional"
                ? "Veredicto Rápido y Puntos Clave"
                : "Respuesta Directa y Resumen"}
            </p>
            <p className="mt-2 !mb-0 text-base font-medium leading-relaxed text-[#171412]">
              {article.directAnswer}
            </p>
          </div>

          {/* Mobile TOC */}
          {tocItems.length > 0 && (
            <nav
              className="mb-8 rounded-2xl border border-[#e8e0d4] bg-white p-5 lg:hidden"
              aria-label="Tabla de contenidos"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#574e47]">
                En esta guía
              </p>
              <ol className="mt-2.5 space-y-1.5 text-sm">
                {tocItems.map((t, i) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-[#5c2434] hover:underline">
                      {i + 1}. {t.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Above-the-fold Comparison Table for Transactional Articles */}
          {article.type === "transactional" && article.comparisonTable && (
            <section id="tabla-comparativa" className="scroll-mt-24">
              <h2>Tabla comparativa rápida</h2>
              <DataTable table={article.comparisonTable} />
            </section>
          )}

          {/* Transactional Products Deep-Dives */}
          {article.type === "transactional" && article.products && article.products.length > 0 && (
            <section id="modelos-analizados" className="scroll-mt-24">
              <h2>
                {article.transactionalSubtype === "single-product"
                  ? "Análisis detallado del perfume protagonista y alternativas directas"
                  : article.transactionalSubtype === "vs-comparison"
                  ? "Análisis individual de cada fragancia enfrentada"
                  : "Análisis profundo de los mejores modelos en Amazon"}
              </h2>

              <div className="mt-5 space-y-6">
                {article.products.map((prod, idx) => (
                  <div key={`${prod.name}-${idx}`} className="perfume-card p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#171412] px-3 py-1 font-mono text-[11px] font-bold text-[#f7ebd2]">
                        #{idx + 1} · {prod.badge || prod.bestFor}
                      </span>
                      {prod.priceRange && (
                        <span className="font-mono text-xs font-bold text-[#9a6f0a]">
                          Rango aprox.: {prod.priceRange}
                        </span>
                      )}
                    </div>

                    <h3 className="!mt-3 !mb-1 text-xl font-extrabold text-[#171412]">
                      {prod.name}
                    </h3>
                    <p className="!mb-3 text-xs font-semibold text-[#5c2434]">
                      Ideal para: {prod.bestFor}
                      {prod.concentration ? ` · ${prod.concentration}` : ""}
                      {prod.longevity ? ` · Duración: ${prod.longevity}` : ""}
                    </p>

                    <p className="text-sm leading-relaxed text-[#3b342e]">{prod.analysis}</p>

                    {prod.keySpecs?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {prod.keySpecs.map((spec) => (
                          <span
                            key={spec}
                            className="rounded-lg border border-[#e8e0d4] bg-[#faf7f2] px-2.5 py-1 font-mono text-[11px] text-[#3b342e]"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                        <p className="!mb-1.5 font-mono text-[11px] font-bold uppercase text-emerald-900">
                          Puntos fuertes
                        </p>
                        <ul className="space-y-1 text-xs text-emerald-950">
                          {(prod.pros || []).map((pro) => (
                            <li key={pro}>✓ {pro}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4">
                        <p className="!mb-1.5 font-mono text-[11px] font-bold uppercase text-rose-900">
                          Puntos a considerar
                        </p>
                        <ul className="space-y-1 text-xs text-rose-950">
                          {(prod.cons || []).map((con) => (
                            <li key={con}>✕ {con}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-4">
                      <AmazonButton
                        queryES={prod.queryES}
                        queryUS={prod.queryUS}
                        asinES={prod.asinES}
                        asinUS={prod.asinUS}
                        label={`Ver ${prod.name} en Amazon`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Main Article Sections */}
          {(article.sections || []).map((sec, idx) => {
            const secId = sec.id || slugifyHeading(sec.heading);
            const isH3 = sec.level === 3;
            return (
              <section key={`${secId}-${idx}`} id={secId} className="scroll-mt-24">
                {isH3 ? <h3>{sec.heading}</h3> : <h2>{sec.heading}</h2>}
                {(sec.paragraphs || []).map((p, pi) => (
                  <p key={pi}>{p}</p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="my-4 space-y-2 rounded-2xl border border-[#e8e0d4] bg-white p-5 text-sm text-[#3b342e]">
                    {sec.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2.5">
                        <span className="mt-1 text-[#9a6f0a]">◆</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.callout && (
                  <div className="my-5 rounded-2xl border border-[#c8962e]/40 bg-[#f7ebd2]/45 p-5">
                    <p className="!mb-1 font-mono text-xs font-bold uppercase tracking-wider text-[#7a5407]">
                      {sec.callout.label}
                    </p>
                    <p className="!mb-0 text-sm text-[#2c2420]">{sec.callout.text}</p>
                  </div>
                )}
                {sec.table && <DataTable table={sec.table} />}
              </section>
            );
          })}

          {/* Contextual Amazon Product Recommendation inside Informational Articles */}
          {article.type === "informational" && (
            <section className="my-8">
              {article.products && article.products.length > 0 ? (
                <div className="space-y-4">
                  {article.products.slice(0, 2).map((prod) => (
                    <AmazonProductCard
                      key={prod.name}
                      item={{
                        id: slugifyHeading(prod.name),
                        badge: prod.badge || "Recomendación Relacionada en Amazon",
                        title: prod.name,
                        subtitle: prod.analysis,
                        features: prod.keySpecs?.length ? prod.keySpecs : prod.pros || [],
                        queryES: prod.queryES,
                        queryUS: prod.queryUS,
                        asinES: prod.asinES,
                        asinUS: prod.asinUS,
                        ctaLabel: `Ver ${prod.name} en Amazon`,
                      }}
                    />
                  ))}
                </div>
              ) : (
                <AmazonProductCard item={fallbackAmazon} />
              )}
            </section>
          )}

          {/* Buyer's Guide Block */}
          {article.buyersGuide && (
            <section
              id="guia-de-compra"
              className="mt-10 scroll-mt-24 rounded-3xl border border-[#e8e0d4] bg-white p-6 sm:p-8"
            >
              <h2 className="!mt-0">{article.buyersGuide.heading}</h2>
              {(article.buyersGuide.paragraphs || []).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <div className="mt-5 rounded-2xl bg-[#faf7f2] p-4 text-sm text-[#3b342e]">
                ¿Quieres comprobar cuántos meses te durará este frasco según tus sprays diarios?{" "}
                <Link href="/calculadora/" className="font-bold text-[#5c2434] underline">
                  Abre nuestra Calculadora de Rendimiento de Perfumes →
                </Link>
              </div>
            </section>
          )}

          {/* FAQs Accordion */}
          {article.faqs && article.faqs.length > 0 && (
            <section id="preguntas-frecuentes" className="mt-10 scroll-mt-24">
              <h2>Preguntas frecuentes</h2>
              <div className="mt-4 space-y-3">
                {article.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-[#e8e0d4] bg-white p-5 open:border-[#c8962e]"
                  >
                    <summary className="cursor-pointer list-none font-display text-base font-bold text-[#171412] flex items-center justify-between gap-4">
                      <span>{faq.question}</span>
                      <span className="font-mono text-lg text-[#9a6f0a] transition group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="!mb-0 mt-3 text-sm leading-relaxed text-[#4f463f]">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* E-E-A-T Editorial Methodology Box */}
          <section className="mt-10 rounded-3xl border border-[#e8e0d4] bg-[#f4efe6] p-6">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#5c2434]">
              Metodología Editorial E-E-A-T · {SITE_DOMAIN}
            </p>
            <p className="mt-2 !mb-0 text-sm text-[#4f463f]">
              Cada guía de {SITE_DOMAIN} se elabora evaluando volumen real por atomización (0,07 a
              0,13 ml/spray), concentración oficial de aceites aromáticos, disponibilidad verificada
              en Amazon España y América y criterios de conservación olfativa. Proyecto editado bajo
              titularidad de {LEGAL_OWNER.name} ({LEGAL_OWNER.location}).{" "}
              <Link href="/sobre-nosotros/" className="font-bold text-[#171412] underline">
                Conoce cómo evaluamos los perfumes
              </Link>
              .
            </p>
          </section>
        </article>

        {/* Sticky Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            {tocItems.length > 0 && (
              <nav
                className="hidden rounded-3xl border border-[#e8e0d4] bg-white p-6 lg:block"
                aria-label="Índice del artículo"
              >
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
                  Índice Rápido
                </p>
                <ol className="mt-3 space-y-2 text-sm">
                  {tocItems.map((t, i) => (
                    <li key={t.id}>
                      <a
                        href={`#${t.id}`}
                        className="text-[#4f463f] transition-colors hover:text-[#5c2434]"
                      >
                        <span className="mr-1.5 font-mono text-xs text-[#9a6f0a]">{i + 1}.</span>
                        {t.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="rounded-3xl bg-[#171412] p-6 text-[#faf7f2]">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#e2b453]">
                Herramienta Gratuita
              </p>
              <h3 className="mt-2 font-display text-xl font-extrabold text-white">
                Calcula cuántos meses rinde tu frasco
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#c7bdb2]">
                Ingresa los ml de tu perfume, tus sprays diarios y el precio para conocer tu costo
                exacto por puesta.
              </p>
              <Link
                href="/calculadora/"
                className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#c8962e] to-[#9a6f0a] px-4 py-2.5 text-xs font-extrabold text-white transition hover:brightness-110"
              >
                Abrir Calculadora de Perfumes →
              </Link>
            </div>

            <AmazonProductCard item={fallbackAmazon} compact />
          </div>
        </aside>
      </div>

      {/* Dynamic Published-Only Related Articles */}
      {related.length > 0 && (
        <section className="wrap mt-14 border-t border-[#e8e0d4] pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6f0a]">
                Sigue explorando este cluster
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#171412]">
                Guías y Comparativas Relacionadas
              </h2>
            </div>
            {cluster && (
              <Link
                href={`/${cluster.id}/`}
                className="text-sm font-bold text-[#5c2434] hover:underline"
              >
                Ver todo en {cluster.shortName} →
              </Link>
            )}
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/${r.slug}/`}
                className="perfume-card flex flex-col justify-between p-5"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#9a6f0a]">
                    {r.type === "transactional" && r.transactionalSubtype
                      ? SUBTYPE_LABELS[r.transactionalSubtype]
                      : "Guía Informativa"}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-extrabold text-[#171412]">
                    {r.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-[#574e47]">{r.metaDescription}</p>
                </div>
                <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-[#786e65]">
                  <span>{r.readTime}</span>
                  <span className="font-bold text-[#5c2434]">Leer guía →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
