import type {SiteLocale} from "@/config/seo";
import type {MarketingSlug} from "./marketing-pages";
import type {ArticleContent, ContentFaq, ContentSection, DirectAnswer, FitGuidance} from "./types";

import locale_ar from "./marketing-depth-locales/ar.json";
import locale_ca from "./marketing-depth-locales/ca.json";
import locale_cs from "./marketing-depth-locales/cs.json";
import locale_da from "./marketing-depth-locales/da.json";
import locale_de from "./marketing-depth-locales/de.json";
import locale_el from "./marketing-depth-locales/el.json";
import locale_en from "./marketing-depth-locales/en.json";
import locale_es from "./marketing-depth-locales/es.json";
import locale_fi from "./marketing-depth-locales/fi.json";
import locale_fr from "./marketing-depth-locales/fr.json";
import locale_he from "./marketing-depth-locales/he.json";
import locale_hi from "./marketing-depth-locales/hi.json";
import locale_hr from "./marketing-depth-locales/hr.json";
import locale_hu from "./marketing-depth-locales/hu.json";
import locale_id from "./marketing-depth-locales/id.json";
import locale_it from "./marketing-depth-locales/it.json";
import locale_ja from "./marketing-depth-locales/ja.json";
import locale_ko from "./marketing-depth-locales/ko.json";
import locale_ms from "./marketing-depth-locales/ms.json";
import locale_nl from "./marketing-depth-locales/nl.json";
import locale_no from "./marketing-depth-locales/no.json";
import locale_pl from "./marketing-depth-locales/pl.json";
import locale_ptBR from "./marketing-depth-locales/pt-BR.json";
import locale_ro from "./marketing-depth-locales/ro.json";
import locale_ru from "./marketing-depth-locales/ru.json";
import locale_sk from "./marketing-depth-locales/sk.json";
import locale_sv from "./marketing-depth-locales/sv.json";
import locale_th from "./marketing-depth-locales/th.json";
import locale_tr from "./marketing-depth-locales/tr.json";
import locale_uk from "./marketing-depth-locales/uk.json";
import locale_vi from "./marketing-depth-locales/vi.json";
import locale_zhHans from "./marketing-depth-locales/zh-Hans.json";
import locale_zhHant from "./marketing-depth-locales/zh-Hant.json";

export interface MarketingDepthOverlay {
  readonly seoTitle?: string;
  readonly seoDescription?: string;
  readonly directAnswer?: DirectAnswer;
  readonly fitGuidance?: FitGuidance;
  readonly extraSections: readonly ContentSection[];
  readonly extraFaq: readonly ContentFaq[];
}

const MARKETING_DEPTH_BY_LOCALE = {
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
} as Record<SiteLocale, Record<MarketingSlug, MarketingDepthOverlay>>;

export function applyMarketingDepth(
  slug: MarketingSlug,
  locale: SiteLocale,
  base: ArticleContent,
): ArticleContent {
  const overlay = MARKETING_DEPTH_BY_LOCALE[locale]?.[slug];
  if (!overlay) return base;
  return {
    ...base,
    seoTitle: overlay.seoTitle ?? base.seoTitle,
    seoDescription: overlay.seoDescription ?? base.seoDescription,
    directAnswer: overlay.directAnswer ?? base.directAnswer,
    fitGuidance: overlay.fitGuidance ?? base.fitGuidance,
    sections: [...base.sections, ...overlay.extraSections],
    faq: [...(base.faq ?? []), ...overlay.extraFaq],
  };
}

export const applyTierOneMarketingDepth = applyMarketingDepth;
