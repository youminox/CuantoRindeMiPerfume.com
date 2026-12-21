import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Math.max(1, Number(page) || 1);
  return {
    title: `Guías y Reseñas de Perfumes — Página ${pageNum} | ${SITE_DOMAIN}`,
    description: `Página ${pageNum} del archivo completo de guías de rendimiento, duración y análisis de perfumes en ${SITE_DOMAIN}.`,
    alternates: {
      canonical: pageNum === 1 ? `${SITE_URL}/guias/` : `${SITE_URL}/guias/pagina/${pageNum}/`,
    },
    robots: { index: true, follow: true },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(pageNum) || pageNum < 1 || pageNum > totalPages) {
    notFound();
  }

  return (
    <ClusterHubView
      cluster={{
        id: "guias",
        name: `Todas las Guías de Perfumería — Página ${pageNum}`,
        shortName: "Todas las Guías",
        icon: "📚",
        tagline: `Página ${pageNum} de ${totalPages}`,
        description:
          "Archivo completo paginado de análisis de perfumes originales, árabes, económicos, concentraciones y cálculo de rendimiento por pulverización.",
      }}
      articles={articles}
      currentPage={pageNum}
      basePath="/guias"
    />
  );
}
