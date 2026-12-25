import type {SiteLocale} from "@/config/seo";
import type {ArticleContent} from "./types";

import locale_ar from "./seo-cluster-locales/ar.json";
import locale_ca from "./seo-cluster-locales/ca.json";
import locale_cs from "./seo-cluster-locales/cs.json";
import locale_da from "./seo-cluster-locales/da.json";
import locale_de from "./seo-cluster-locales/de.json";
import locale_el from "./seo-cluster-locales/el.json";
import locale_en from "./seo-cluster-locales/en.json";
import locale_es from "./seo-cluster-locales/es.json";
import locale_fi from "./seo-cluster-locales/fi.json";
import locale_fr from "./seo-cluster-locales/fr.json";
import locale_he from "./seo-cluster-locales/he.json";
import locale_hi from "./seo-cluster-locales/hi.json";
import locale_hr from "./seo-cluster-locales/hr.json";
import locale_hu from "./seo-cluster-locales/hu.json";
import locale_id from "./seo-cluster-locales/id.json";
import locale_it from "./seo-cluster-locales/it.json";
import locale_ja from "./seo-cluster-locales/ja.json";
import locale_ko from "./seo-cluster-locales/ko.json";
import locale_ms from "./seo-cluster-locales/ms.json";
import locale_nl from "./seo-cluster-locales/nl.json";
import locale_no from "./seo-cluster-locales/no.json";
import locale_pl from "./seo-cluster-locales/pl.json";
import locale_ptBR from "./seo-cluster-locales/pt-BR.json";
import locale_ro from "./seo-cluster-locales/ro.json";
import locale_ru from "./seo-cluster-locales/ru.json";
import locale_sk from "./seo-cluster-locales/sk.json";
import locale_sv from "./seo-cluster-locales/sv.json";
import locale_th from "./seo-cluster-locales/th.json";
import locale_tr from "./seo-cluster-locales/tr.json";
import locale_uk from "./seo-cluster-locales/uk.json";
import locale_vi from "./seo-cluster-locales/vi.json";
import locale_zhHans from "./seo-cluster-locales/zh-Hans.json";
import locale_zhHant from "./seo-cluster-locales/zh-Hant.json";

export const seoClusterSlugs = [
  "single-cut-laser-jigsaw-svg-guide",
  "shaped-silhouette-jigsaw-puzzle-maker",
  "wooden-acrylic-puzzle-tab-kerf-guide",
  "jigsawdesigner-vs-online-puzzle-generators",
  "puzzle-piece-count-grid-size-calculator-guide",
] as const;

export type SeoClusterSlug = (typeof seoClusterSlugs)[number];

export function isSeoClusterSlug(value: string): value is SeoClusterSlug {
  return (seoClusterSlugs as readonly string[]).includes(value);
}

const SEO_CLUSTERS_BY_LOCALE = {
  ar: locale_ar,
  ca: locale_ca,
  cs: locale_cs,
  da: locale_da,
  de: locale_de,
  el: locale_el,
  en: locale_en,
  es: locale_es,
  fi: locale_fi,
  fr: locale_fr,
  he: locale_he,
  hi: locale_hi,
  hr: locale_hr,
  hu: locale_hu,
  id: locale_id,
  it: locale_it,
  ja: locale_ja,
  ko: locale_ko,
  ms: locale_ms,
  nl: locale_nl,
  no: locale_no,
  pl: locale_pl,
  "pt-BR": locale_ptBR,
  ro: locale_ro,
  ru: locale_ru,
  sk: locale_sk,
  sv: locale_sv,
  th: locale_th,
  tr: locale_tr,
  uk: locale_uk,
  vi: locale_vi,
  "zh-Hans": locale_zhHans,
  "zh-Hant": locale_zhHant,
} as unknown as Record<SiteLocale, Record<SeoClusterSlug, ArticleContent>>;

export function getSeoClusterPage(
  slug: SeoClusterSlug,
  locale: SiteLocale,
): ArticleContent | null {
  return SEO_CLUSTERS_BY_LOCALE[locale]?.[slug] ?? null;
}
