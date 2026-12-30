import type {Metadata} from "next";
import Image from "next/image";
import {notFound} from "next/navigation";
import {setRequestLocale} from "next-intl/server";

import AppStoreCTA from "@/components/AppStoreCTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import TemplateShareBox from "@/components/TemplateShareBox";
import {getMediaDimensions} from "@/config/media";
import {FULL_CONTENT_LOCALES, isRouteAvailable, isSiteLocale} from "@/config/seo";
import {getTemplatesPage, type PuzzleTemplateItem} from "@/content/templates-page";
import {Link} from "@/i18n/navigation";
import {
  absoluteUrl,
  createBreadcrumbJsonLd,
  createPageMetadata,
  localizedAbsoluteUrl,
} from "@/lib/seo";

const pathname = "/free-puzzle-svg-templates";

export const dynamicParams = false;

export function generateStaticParams() {
  return FULL_CONTENT_LOCALES.map((locale) => ({locale}));
}

function resolvePage(locale: string) {
  if (
    !isSiteLocale(locale) ||
    !isRouteAvailable(pathname, locale)
  ) {
    notFound();
  }

  return {content: getTemplatesPage(locale), locale};
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  const resolved = resolvePage(locale);

  return createPageMetadata({
    locale: resolved.locale,
    pathname,
    title: resolved.content.seoTitle,
    description: resolved.content.seoDescription,
  });
}

export default async function FreePuzzleSvgTemplatesPage({
  params,
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const resolved = resolvePage(locale);
  const {content} = resolved;

  setRequestLocale(resolved.locale);

  const allTemplates = [...content.exportedTemplates, ...content.starterTemplates];

  const itemList = {
    "@type": "ItemList",
    numberOfItems: allTemplates.length,
    itemListElement: allTemplates.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.title,
      item: {
        "@type": "CreativeWork",
        name: item.title,
        description: item.summary,
        encodingFormat: "image/svg+xml",
        url: absoluteUrl(item.src),
        image: absoluteUrl(item.src),
      },
    })),
  };

  const collectionPage = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: localizedAbsoluteUrl(resolved.locale, pathname),
    name: content.seoTitle,
    description: content.seoDescription,
    inLanguage: resolved.locale,
    datePublished: "2026-12-24",
    dateModified: "2026-12-30",
    mainEntity: itemList,
  };

  const breadcrumbJsonLd = createBreadcrumbJsonLd({
    locale: resolved.locale,
    items: [
      {name: content.labels.home, pathname: "/"},
      {name: content.labels.pageName, pathname},
    ],
  });

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: resolved.locale,
    mainEntity: content.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {"@type": "Answer", text: item.answer},
    })),
  };

  return (
    <div
      data-content-hub="free-puzzle-svg-templates"
      className="min-h-screen bg-background text-foreground"
    >
      <JsonLd data={[collectionPage, breadcrumbJsonLd, faqJsonLd]} />
      <SiteHeader />

      <main className="site-shell pb-20 pt-28 md:pt-36">
        <Breadcrumbs
          ariaLabel={content.labels.breadcrumbs}
          items={[
            {label: `${"JigsawDesigner"} — ${content.labels.home}`, href: "/"},
            {label: content.labels.pageName},
          ]}
        />

        <header className="max-w-4xl border-b border-border pb-10">
          <p className="section-eyebrow">{content.eyebrow}</p>
          <h1 className="display-title mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:leading-[1.12]">
            {content.title}
          </h1>
          <p className="prose-copy mt-6 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-300">
            {content.intro}
          </p>
        </header>

        <section aria-labelledby="exported-templates-title" className="py-14">
          <div className="max-w-3xl">
            <h2 id="exported-templates-title" className="display-title text-2xl font-semibold tracking-tight md:text-3xl">
              {content.exportedHeading}
            </h2>
            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
              {content.exportedIntro}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {content.exportedTemplates.map((template, index) => (
              <TemplateCard
                key={template.id}
                template={template}
                labels={content.labels}
                priority={index < 2}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="starter-templates-title" className="border-t border-border py-14">
          <div className="max-w-3xl">
            <h2 id="starter-templates-title" className="display-title text-2xl font-semibold tracking-tight md:text-3xl">
              {content.starterHeading}
            </h2>
            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
              {content.starterIntro}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {content.starterTemplates.map((template, index) => (
              <TemplateCard
                key={template.id}
                template={template}
                labels={content.labels}
                priority={index < 1}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="template-guide-title" className="border-t border-border py-14">
          <div className="max-w-3xl">
            <h2 id="template-guide-title" className="display-title text-2xl font-semibold tracking-tight md:text-3xl">
              {content.guideHeading}
            </h2>
            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
              {content.guideIntro}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {content.guideSteps.map((step) => (
              <article
                key={step.id}
                id={step.id}
                className="flex flex-col rounded-2xl border border-border bg-background-secondary/50 p-6"
              >
                <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">{step.body}</p>
                <ul className="mt-5 space-y-2.5 border-t border-border pt-4 text-sm leading-6">
                  {step.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <span className="text-primary-dark dark:text-primary-light" aria-hidden="true">✓</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <aside className="mt-10 grid gap-4 rounded-xl border border-border bg-background-secondary p-6 md:grid-cols-[0.42fr_1.58fr] md:p-8">
            <h3 className="text-lg font-semibold">{content.labels.usageNoteTitle}</h3>
            <p className="text-sm leading-7 text-gray-600 dark:text-gray-300">
              {content.labels.usageNoteBody}
            </p>
          </aside>

          <TemplateShareBox
            heading={content.labels.shareHeading ?? "Share or Credit These Single-Cut SVG Templates"}
            intro={content.labels.shareIntro ?? "Posting your laser-cut puzzle build on Instructables, Reddit, or a cutter forum? Copy this clean Markdown attribution link in one click:"}
            buttonLabel={content.labels.copyShareBtn ?? "Copy Markdown Link"}
            copiedLabel={content.labels.copiedLabel ?? "Copied"}
            failedLabel={content.labels.copyFailedLabel ?? "Copy failed"}
            pageUrl={localizedAbsoluteUrl(resolved.locale, pathname)}
          />
        </section>

        <section aria-labelledby="templates-faq-title" className="border-t border-border py-14">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <h2 id="templates-faq-title" className="display-title text-3xl font-semibold tracking-tight md:text-4xl">
              {content.faqHeading}
            </h2>
            <div className="border-y border-border">
              {content.faq.map((item) => (
                <details
                  key={item.question}
                  data-faq-item="true"
                  className="group border-b border-border py-5 last:border-b-0"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:hidden">
                    <span>{item.question}</span>
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-gray-500 transition-transform group-open:rotate-45"
                      viewBox="0 0 20 20"
                      fill="none"
                    >
                      <path
                        d="M10 4v12M4 10h12"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                      />
                    </svg>
                  </summary>
                  <p className="prose-copy mt-4 max-w-2xl leading-7 text-gray-600 dark:text-gray-300">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="templates-related-title" className="border-t border-border py-14">
          <h2 id="templates-related-title" className="text-2xl font-semibold tracking-tight">
            {content.relatedHeading}
          </h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.related.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-background p-6 transition-colors hover:border-primary/50"
              >
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                    {item.description}
                  </p>
                </div>
                <span
                  className="mt-4 inline-flex text-primary-dark transition-transform group-hover:translate-x-1 dark:text-primary-light"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-8 flex flex-col gap-7 border-y border-border py-12 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold">{content.labels.ctaTitle}</h2>
            <p className="mt-3 leading-7 text-gray-600 dark:text-gray-300">
              {content.labels.ctaDescription}
            </p>
          </div>
          <AppStoreCTA
            location="templates"
            pageId="free-puzzle-svg-templates"
            label={content.labels.ctaLabel}
            ariaLabel={content.labels.ctaAria}
            className="shrink-0"
          />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function TemplateCard({
  template,
  labels,
  priority = false,
}: {
  template: PuzzleTemplateItem;
  labels: {
    readonly downloadSvg: string;
    readonly pieces: string;
    readonly dimensions: string;
    readonly structure: string;
    readonly source: string;
  };
  priority?: boolean;
}) {
  const {width, height} = getMediaDimensions(template.src);

  return (
    <article
      id={template.id}
      data-content-status="published"
      className="flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-background shadow-sm"
    >
      <div>
        <figure
          data-media-evidence="true"
          data-media-source="exported-svg"
          data-media-source-label={template.sourceLabel}
          className="border-b border-border bg-white p-6"
        >
          <div className="flex aspect-[4/3] items-center justify-center">
            <Image
              src={template.src}
              alt={template.alt}
              width={width}
              height={height}
              sizes="(max-width: 768px) calc(100vw - 4rem), 420px"
              priority={priority}
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <figcaption className="sr-only">
            {labels.source}: {template.sourceLabel}
          </figcaption>
        </figure>

        <div className="p-6">
          <h3 className="text-lg font-semibold tracking-tight">{template.title}</h3>
          <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
            {template.summary}
          </p>

          <dl className="mt-5 space-y-2 border-t border-border pt-4 text-xs leading-5">
            <div className="flex justify-between gap-4">
              <dt className="font-medium text-gray-500 dark:text-gray-400">{labels.pieces}</dt>
              <dd className="text-right font-medium text-foreground">{template.piecesLabel}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="font-medium text-gray-500 dark:text-gray-400">{labels.dimensions}</dt>
              <dd className="text-right text-foreground">{template.dimensionsLabel}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="font-medium text-gray-500 dark:text-gray-400">{labels.structure}</dt>
              <dd className="text-right text-foreground">{template.structureLabel}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="border-t border-border px-6 py-4">
        <a
          href={template.src}
          download={template.filename}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <span>{labels.downloadSvg}</span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </article>
  );
}
