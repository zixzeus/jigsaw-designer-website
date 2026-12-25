import type {VersionedMediaPath} from "@/config/media";
import type {SiteLocale} from "@/config/seo";
import type {ContentFaq, RelatedLink} from "./types";

import locale_ar from "./templates-locales/ar.json";
import locale_ca from "./templates-locales/ca.json";
import locale_cs from "./templates-locales/cs.json";
import locale_da from "./templates-locales/da.json";
import locale_de from "./templates-locales/de.json";
import locale_el from "./templates-locales/el.json";
import locale_en from "./templates-locales/en.json";
import locale_es from "./templates-locales/es.json";
import locale_fi from "./templates-locales/fi.json";
import locale_fr from "./templates-locales/fr.json";
import locale_he from "./templates-locales/he.json";
import locale_hi from "./templates-locales/hi.json";
import locale_hr from "./templates-locales/hr.json";
import locale_hu from "./templates-locales/hu.json";
import locale_id from "./templates-locales/id.json";
import locale_it from "./templates-locales/it.json";
import locale_ja from "./templates-locales/ja.json";
import locale_ko from "./templates-locales/ko.json";
import locale_ms from "./templates-locales/ms.json";
import locale_nl from "./templates-locales/nl.json";
import locale_no from "./templates-locales/no.json";
import locale_pl from "./templates-locales/pl.json";
import locale_ptBR from "./templates-locales/pt-BR.json";
import locale_ro from "./templates-locales/ro.json";
import locale_ru from "./templates-locales/ru.json";
import locale_sk from "./templates-locales/sk.json";
import locale_sv from "./templates-locales/sv.json";
import locale_th from "./templates-locales/th.json";
import locale_tr from "./templates-locales/tr.json";
import locale_uk from "./templates-locales/uk.json";
import locale_vi from "./templates-locales/vi.json";
import locale_zhHans from "./templates-locales/zh-Hans.json";
import locale_zhHant from "./templates-locales/zh-Hant.json";

export type TemplateCategory = "starter-grid" | "shaped-outline" | "exported-example" | "slot-profile";

export interface PuzzleTemplateItem {
  readonly id: string;
  readonly category: TemplateCategory;
  readonly title: string;
  readonly summary: string;
  readonly src: VersionedMediaPath;
  readonly filename: string;
  readonly alt: string;
  readonly sourceLabel: string;
  readonly piecesLabel: string;
  readonly dimensionsLabel: string;
  readonly structureLabel: string;
}

export interface TemplatesGuideStep {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly bullets: readonly string[];
}

export interface TemplatesPageContent {
  readonly navLabel: string;
  readonly homeCardEyebrow: string;
  readonly homeCardTitle: string;
  readonly homeCardDescription: string;
  readonly seoTitle: string;
  readonly seoDescription: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly intro: string;
  readonly starterHeading: string;
  readonly starterIntro: string;
  readonly exportedHeading: string;
  readonly exportedIntro: string;
  readonly guideHeading: string;
  readonly guideIntro: string;
  readonly faqHeading: string;
  readonly relatedHeading: string;
  readonly labels: {
    readonly home: string;
    readonly pageName: string;
    readonly breadcrumbs: string;
    readonly downloadSvg: string;
    readonly pieces: string;
    readonly dimensions: string;
    readonly structure: string;
    readonly source: string;
    readonly usageNoteTitle: string;
    readonly usageNoteBody: string;
    readonly ctaTitle: string;
    readonly ctaDescription: string;
    readonly ctaLabel: string;
    readonly ctaAria: string;
    readonly shareHeading?: string;
    readonly shareIntro?: string;
    readonly copyShareBtn?: string;
    readonly copiedLabel?: string;
    readonly copyFailedLabel?: string;
  };
  readonly starterTemplates: readonly PuzzleTemplateItem[];
  readonly exportedTemplates: readonly PuzzleTemplateItem[];
  readonly guideSteps: readonly TemplatesGuideStep[];
  readonly faq: readonly ContentFaq[];
  readonly related: readonly RelatedLink[];
}

const TEMPLATES_PAGES = {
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
} as Record<SiteLocale, TemplatesPageContent>;

export function getTemplatesPage(locale: SiteLocale): TemplatesPageContent {
  return TEMPLATES_PAGES[locale];
}
