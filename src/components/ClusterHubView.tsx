import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { ITEMS_PER_HUB_PAGE, type ClusterMeta } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function ClusterHubView({
  cluster,
  articles,
  currentPage,
  basePath,
}: {
  cluster: ClusterMeta;
  articles: ArticleCardDTO[];
  currentPage: number;
  basePath: string;
}) {
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * ITEMS_PER_HUB_PAGE;
  const pageItems = articles.slice(start, start + ITEMS_PER_HUB_PAGE);
  const featuredAmazon =
    FEATURED_AMAZON_CATALOG[cluster.id] ||
    FEATURED_AMAZON_CATALOG["rendimiento-pulverizaciones-y-calculadora"];

  return (
    <div className="pb-16">
      <header className="atelier-stage py-12 sm:py-16">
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
            <span className="text-[#f7ebd2]">{cluster.shortName}</span>
          </nav>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#c8962e]/40 bg-[#c8962e]/15 px-3 py-1 font-mono text-xs font-bold text-[#f7ebd2]">
            <span>{cluster.icon}</span>
            <span>{articles.length} guías activas</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            {cluster.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#d6cec4]">{cluster.description}</p>
        </div>
      </header>

      <section className="wrap mt-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="perfume-card flex flex-col overflow-hidden"
            >
              {item.requiresImage && item.image && (
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#171412]">
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    width={item.imageWidth || 840}
                    height={item.imageHeight || 560}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#9a6f0a]">
                    {item.type === "transactional" && item.transactionalSubtype
                      ? SUBTYPE_LABELS[item.transactionalSubtype]
                      : "Guía Informativa"}
                  </span>
                  <h2 className="mt-2 font-display text-lg font-extrabold leading-snug text-[#171412]">
                    {item.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#574e47]">
                    {item.metaDescription}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#efe8dc] pt-3 font-mono text-[11px] text-[#786e65]">
                  <span>{item.readTime}</span>
                  <span className="font-bold text-[#5c2434]">Leer análisis →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Clean Crawlable HTML Pagination */}
        {totalPages > 1 && (
          <nav
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
            aria-label="Paginación de categoría"
          >
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => {
              const href = p === 1 ? `${basePath}/` : `${basePath}/pagina/${p}/`;
              return (
                <Link
                  key={p}
                  href={href}
                  className={`rounded-xl px-4 py-2 font-mono text-xs font-bold transition ${
                    p === safePage
                      ? "bg-[#171412] text-[#f7ebd2]"
                      : "border border-[#e8e0d4] bg-white text-[#3b342e] hover:border-[#9a6f0a]"
                  }`}
                >
                  Página {p}
                </Link>
              );
            })}
          </nav>
        )}

        <div className="mt-12">
          <AmazonProductCard item={featuredAmazon} />
        </div>
      </section>
    </div>
  );
}
