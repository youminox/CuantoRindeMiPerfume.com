import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import ClusterHubView from "@/components/ClusterHubView";
import {
  getAllRenderableSlugs,
  getArticleBySlug,
  getPublishedArticlesByCluster,
  getRelatedPublishedArticles,
  isArticlePublished,
} from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  const clusterParams = CLUSTERS.map((c) => ({ slug: c.id }));
  const articleParams = getAllRenderableSlugs().map((slug) => ({ slug }));
  return [...clusterParams, ...articleParams];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const cluster = getClusterById(slug);
  if (cluster) {
    return {
      title: `${cluster.name} — Guías y Comparativas`,
      description: cluster.description,
      alternates: { canonical: `${SITE_URL}/${cluster.id}/` },
      robots: { index: true, follow: true },
    };
  }

  const article = getArticleBySlug(slug);
  if (!article) {
    return {
      title: `Página no encontrada | ${SITE_DOMAIN}`,
      robots: { index: false, follow: false },
    };
  }

  const published = isArticlePublished(article);
  const canonical = `${SITE_URL}/${article.slug}/`;
  const hasPhoto = article.type === "transactional" && article.requiresImage && Boolean(article.image);

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical },
    robots: published ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: "article",
      url: canonical,
      title: article.title,
      description: article.metaDescription,
      locale: "es_ES",
      ...(hasPhoto && article.image
        ? {
            images: [
              {
                url: `${SITE_URL}${article.image}`,
                width: article.imageWidth || 840,
                height: article.imageHeight || 560,
                alt: article.imageAlt || article.title,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function SlugResolverPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const cluster = getClusterById(slug);
  if (cluster) {
    const articles = getPublishedArticlesByCluster(cluster.id);
    return (
      <ClusterHubView
        cluster={cluster}
        articles={articles}
        currentPage={1}
        basePath={`/${cluster.id}`}
      />
    );
  }

  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const related = getRelatedPublishedArticles(article, 6);
  return <ArticleLayout article={article} related={related} />;
}
