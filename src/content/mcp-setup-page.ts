import type {SiteLocale} from "@/config/seo";
import type {ContentFaq, RelatedLink} from "./types";

import locale_ar from "./mcp-setup-locales/ar.json";
import locale_ca from "./mcp-setup-locales/ca.json";
import locale_cs from "./mcp-setup-locales/cs.json";
import locale_da from "./mcp-setup-locales/da.json";
import locale_de from "./mcp-setup-locales/de.json";
import locale_el from "./mcp-setup-locales/el.json";
import locale_en from "./mcp-setup-locales/en.json";
import locale_es from "./mcp-setup-locales/es.json";
import locale_fi from "./mcp-setup-locales/fi.json";
import locale_fr from "./mcp-setup-locales/fr.json";
import locale_he from "./mcp-setup-locales/he.json";
import locale_hi from "./mcp-setup-locales/hi.json";
import locale_hr from "./mcp-setup-locales/hr.json";
import locale_hu from "./mcp-setup-locales/hu.json";
import locale_id from "./mcp-setup-locales/id.json";
import locale_it from "./mcp-setup-locales/it.json";
import locale_ja from "./mcp-setup-locales/ja.json";
import locale_ko from "./mcp-setup-locales/ko.json";
import locale_ms from "./mcp-setup-locales/ms.json";
import locale_nl from "./mcp-setup-locales/nl.json";
import locale_no from "./mcp-setup-locales/no.json";
import locale_pl from "./mcp-setup-locales/pl.json";
import locale_ptBR from "./mcp-setup-locales/pt-BR.json";
import locale_ro from "./mcp-setup-locales/ro.json";
import locale_ru from "./mcp-setup-locales/ru.json";
import locale_sk from "./mcp-setup-locales/sk.json";
import locale_sv from "./mcp-setup-locales/sv.json";
import locale_th from "./mcp-setup-locales/th.json";
import locale_tr from "./mcp-setup-locales/tr.json";
import locale_uk from "./mcp-setup-locales/uk.json";
import locale_vi from "./mcp-setup-locales/vi.json";
import locale_zhHans from "./mcp-setup-locales/zh-Hans.json";
import locale_zhHant from "./mcp-setup-locales/zh-Hant.json";

export interface McpCodeExample {
  readonly label: string;
  readonly code: string;
}

export interface McpQuickstartStep {
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

export interface McpQuickstartBlock {
  readonly navTitle: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly intro: string;
  readonly steps: readonly McpQuickstartStep[];
  readonly note: string;
}

export interface McpGuideSection {
  readonly id: string;
  readonly navTitle: string;
  readonly title: string;
  readonly intro: string;
  readonly bullets: readonly string[];
  readonly note: string;
  readonly advancedSummary: string;
  readonly advancedNote: string;
  readonly snippets: readonly McpCodeExample[];
}

export interface McpCapabilityRow {
  readonly domain: string;
  readonly tools: string;
  readonly summary: string;
}

export interface McpSetupPageContent {
  readonly navLabel: string;
  readonly helpCardTitle: string;
  readonly helpCardDescription: string;
  readonly seoTitle: string;
  readonly seoDescription: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly intro: string;
  readonly highlights: readonly string[];
  readonly quickstart: McpQuickstartBlock;
  readonly sections: readonly McpGuideSection[];
  readonly capabilitiesHeading: string;
  readonly capabilitiesIntro: string;
  readonly capabilitiesHeaders: readonly string[];
  readonly capabilitiesRows: readonly McpCapabilityRow[];
  readonly promptsHeading: string;
  readonly promptsIntro: string;
  readonly starterPrompts: readonly McpCodeExample[];
  readonly faqHeading: string;
  readonly relatedHeading: string;
  readonly labels: {
    readonly home: string;
    readonly help: string;
    readonly pageName: string;
    readonly breadcrumbs: string;
    readonly contents: string;
    readonly highlights: string;
    readonly copyButton: string;
    readonly copiedLabel: string;
    readonly copyFailedLabel: string;
    readonly ctaTitle: string;
    readonly ctaDescription: string;
    readonly ctaLabel: string;
  };
  readonly faq: readonly ContentFaq[];
  readonly related: readonly RelatedLink[];
}

const MCP_SETUP_PAGES = {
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
} as const satisfies Record<SiteLocale, McpSetupPageContent>;

export function getMcpSetupPage(locale: SiteLocale): McpSetupPageContent {
  return MCP_SETUP_PAGES[locale] ?? MCP_SETUP_PAGES.en;
}
