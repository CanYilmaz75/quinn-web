import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GuideArticlePage } from "@/components/marketing/guide-article";
import { getGuideArticle, guideAlternates, guideArticles, guideHref } from "@/content/guide";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guideArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getGuideArticle((await params).slug);
  if (!article) return {};
  const { metaTitle: title, description } = article;
  return {
    title,
    description,
    alternates: guideAlternates(guideHref(article.slug)),
    openGraph: {
      title, description, url: guideHref(article.slug), siteName: "Quinn", locale: "de_DE",
      type: "article", publishedTime: article.published, modifiedTime: article.updated
    },
    twitter: { card: "summary", title, description }
  };
}

export default async function Page({ params }: Props) {
  const article = getGuideArticle((await params).slug);
  if (!article) notFound();
  return <GuideArticlePage article={article} />;
}
