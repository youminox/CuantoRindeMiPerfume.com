import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Guías, Rankings y Reseñas de Perfumes en Español — ${SITE_DOMAIN}`,
  description:
    "Explora todas las guías publicadas sobre duración de perfumes, sprays por mililitro, fragancias de diseñador, perfumes árabes, económicos y conservación.",
  alternates: {
    canonical: `${SITE_URL}/guias/`,
  },
  robots: { index: true, follow: true },
};

export default function GuiasPage() {
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      cluster={{
        id: "guias",
        name: "Todas las Guías y Comparativas de Perfumería",
        shortName: "Todas las Guías",
        icon: "📚",
        tagline: "Índice completo actualizado diariamente",
        description:
          "Recopilación completa de reseñas de perfumes de diseñador, perfumes árabes, fragancias económicas, comparativas cara a cara y manuales de rendimiento y conservación.",
      }}
      articles={articles}
      currentPage={1}
      basePath="/guias"
    />
  );
}
