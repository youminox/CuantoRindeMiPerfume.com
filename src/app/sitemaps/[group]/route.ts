import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

function renderUrlSet(entries: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }>) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ group: string }> }
) {
  const { group } = await context.params;
  const cleanGroup = group.replace(/\.xml$/i, "");
  const published = getPublishedArticleIndex();
  const latestAll = published.reduce(
    (max, a) => (a.releaseAt > max ? a.releaseAt : max),
    LAUNCH_DATE_ISO
  );

  let entries: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }> = [];

  if (cleanGroup === "core") {
    entries = [
      { loc: `${SITE_URL}/`, lastmod: latestAll, changefreq: "daily", priority: "1.0" },
      { loc: `${SITE_URL}/calculadora/`, lastmod: LAUNCH_DATE_ISO, changefreq: "weekly", priority: "0.9" },
      { loc: `${SITE_URL}/guias/`, lastmod: latestAll, changefreq: "daily", priority: "0.8" },
      ...CLUSTERS.map((c) => {
        const clusterLatest = published
          .filter((a) => a.cluster === c.id)
          .reduce((m, a) => (a.releaseAt > m ? a.releaseAt : m), LAUNCH_DATE_ISO);
        return {
          loc: `${SITE_URL}/${c.id}/`,
          lastmod: clusterLatest,
          changefreq: "daily",
          priority: "0.8",
        };
      }),
      { loc: `${SITE_URL}/sobre-nosotros/`, lastmod: LAUNCH_DATE_ISO, changefreq: "monthly", priority: "0.4" },
      { loc: `${SITE_URL}/carlos-eden-lingan-borja/`, lastmod: LAUNCH_DATE_ISO, changefreq: "monthly", priority: "0.6" },
      { loc: `${SITE_URL}/aviso-de-afiliados/`, lastmod: LAUNCH_DATE_ISO, changefreq: "monthly", priority: "0.3" },
      { loc: `${SITE_URL}/politica-de-privacidad/`, lastmod: LAUNCH_DATE_ISO, changefreq: "monthly", priority: "0.3" },
      { loc: `${SITE_URL}/terminos-y-condiciones/`, lastmod: LAUNCH_DATE_ISO, changefreq: "monthly", priority: "0.3" },
      { loc: `${SITE_URL}/aviso-legal/`, lastmod: LAUNCH_DATE_ISO, changefreq: "monthly", priority: "0.3" },
    ];
  } else if (cleanGroup === "transactional") {
    entries = published
      .filter((a) => a.type === "transactional")
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.releaseAt,
        changefreq: "weekly",
        priority: a.requiresImage ? "0.9" : "0.8",
      }));
  } else if (cleanGroup === "informational") {
    entries = published
      .filter((a) => a.type === "informational")
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.releaseAt,
        changefreq: "monthly",
        priority: "0.7",
      }));
  } else {
    return new Response("Not Found", { status: 404 });
  }

  return new Response(renderUrlSet(entries), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
