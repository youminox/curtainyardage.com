import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InformationalTemplate from "@/components/InformationalTemplate";
import TransactionalTemplate from "@/components/TransactionalTemplate";
import {
  SITE_URL,
  getAllArticleSlugs,
  getArticleBySlug,
} from "@/lib/content";

export async function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const canonical = `${SITE_URL}/${article.slug}/`;
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: article.title,
      description: article.metaDescription,
      images: [
        {
          url: `${SITE_URL}${article.image}`,
          width: 800,
          height: 450,
          alt: article.imageAlt,
        },
      ],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  if (article.type === "transactional") {
    return <TransactionalTemplate article={article} />;
  }
  return <InformationalTemplate article={article} />;
}
