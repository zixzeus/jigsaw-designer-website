import type {SiteLocale} from "@/config/seo";
import {
  getGeneratedSiteTranslation,
  hasGeneratedLocaleContent,
} from "@/content/localized-content";
import {
  getMarketingPage,
  marketingSlugs,
  type MarketingSlug,
} from "@/content/marketing-pages";
import {isTierOneLocale} from "@/content/types";

export interface MarketingTopicSummary {
  readonly slug: MarketingSlug;
  readonly href: `/${MarketingSlug}`;
  readonly title: string;
  readonly eyebrow: string;
  readonly description: string;
}

export function getLocalizedMarketingTopics(
  locale: SiteLocale,
): MarketingTopicSummary[] {
  const generated = !isTierOneLocale(locale) && hasGeneratedLocaleContent(locale)
    ? getGeneratedSiteTranslation(locale).content.marketing
    : null;

  return marketingSlugs.flatMap((slug) => {
    const article = isTierOneLocale(locale)
      ? getMarketingPage(slug, locale)
      : generated?.[slug] ?? null;
    if (!article) return [];
    return [{
      slug,
      href: `/${slug}` as const,
      title: article.title,
      eyebrow: article.eyebrow,
      description: article.seoDescription,
    }];
  });
}
