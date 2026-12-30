import type {Metadata} from "next";
import {notFound} from "next/navigation";
import type {CSSProperties} from "react";
import {setRequestLocale} from "next-intl/server";

import AppStoreCTA from "@/components/AppStoreCTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import McpCodeBlock from "@/components/McpCodeBlock";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import {PRODUCT_FACTS} from "@/config/product";
import {FULL_CONTENT_LOCALES, isRouteAvailable, isSiteLocale} from "@/config/seo";
import {getMcpSetupPage} from "@/content/mcp-setup-page";
import {Link} from "@/i18n/navigation";
import {
  absoluteUrl,
  createBreadcrumbJsonLd,
  createPageMetadata,
  localizedAbsoluteUrl,
} from "@/lib/seo";

const pathname = "/help/mcp-setup";

export const dynamicParams = false;

export function generateStaticParams() {
  return FULL_CONTENT_LOCALES.map((locale) => ({locale}));
}

function resolvePage(locale: string) {
  if (!isSiteLocale(locale) || !isRouteAvailable(pathname, locale)) {
    notFound();
  }
  return {content: getMcpSetupPage(locale), locale};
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

export default async function McpSetupHelpPage({
  params,
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const resolved = resolvePage(locale);
  const {content} = resolved;

  setRequestLocale(resolved.locale);

  const canonical = localizedAbsoluteUrl(resolved.locale, pathname);

  const techArticleJsonLd = {
    "@context": "https://schema.org",
    "@type": ["Article", "TechArticle"],
    headline: content.title,
    description: content.seoDescription,
    inLanguage: resolved.locale,
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
    image: absoluteUrl(PRODUCT_FACTS.defaultSocialImage),
    mainEntityOfPage: canonical,
    author: {
      "@type": "Organization",
      name: PRODUCT_FACTS.name,
      url: PRODUCT_FACTS.websiteOrigin,
    },
    publisher: {
      "@type": "Organization",
      name: PRODUCT_FACTS.name,
      url: PRODUCT_FACTS.websiteOrigin,
    },
  };

  const breadcrumbJsonLd = createBreadcrumbJsonLd({
    locale: resolved.locale,
    items: [
      {name: content.labels.home, pathname: "/"},
      {name: content.labels.help, pathname: "/help"},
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

  const responsiveTableVars = {
    "--col-2": JSON.stringify(content.capabilitiesHeaders[1] ?? ""),
    "--col-3": JSON.stringify(content.capabilitiesHeaders[2] ?? ""),
  } as CSSProperties;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={[techArticleJsonLd, breadcrumbJsonLd, faqJsonLd]} />
      <SiteHeader />

      <main>
        <article>
          <header className="border-b border-border pt-28 pb-14 md:pt-36 md:pb-20">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <Breadcrumbs
                ariaLabel={content.labels.breadcrumbs}
                items={[
                  {label: content.labels.home, href: "/"},
                  {label: content.labels.help, href: "/help"},
                  {label: content.labels.pageName},
                ]}
              />
              <div className="max-w-4xl">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-dark dark:text-primary-light">
                  {content.eyebrow}
                </p>
                <h1 className="display-title text-4xl font-semibold tracking-[-0.035em] sm:text-5xl md:text-6xl md:leading-[1.06]">
                  {content.title}
                </h1>
                <p className="prose-copy mt-6 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-300">
                  {content.intro}
                </p>
              </div>
            </div>
          </header>

          <div className="border-b border-border">
            <nav
              aria-label={content.labels.contents}
              className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4 text-sm md:px-8"
            >
              <span className="shrink-0 font-semibold text-foreground">
                {content.labels.contents}
              </span>
              <a
                href="#quick-start"
                className="py-1 font-medium text-primary-dark transition-colors hover:text-foreground dark:text-primary-light"
              >
                {content.quickstart.navTitle}
              </a>
              {content.sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="py-1 text-gray-600 transition-colors hover:text-foreground dark:text-gray-300"
                >
                  {section.navTitle}
                </a>
              ))}
              <a
                href="#capabilities"
                className="py-1 text-gray-600 transition-colors hover:text-foreground dark:text-gray-300"
              >
                {content.capabilitiesHeading}
              </a>
              <a
                href="#faq"
                className="py-1 text-gray-600 transition-colors hover:text-foreground dark:text-gray-300"
              >
                {content.faqHeading}
              </a>
            </nav>
          </div>

          <section className="mx-auto max-w-7xl px-5 py-10 md:px-8">
            <h2 className="text-sm font-semibold text-foreground">
              {content.labels.highlights}
            </h2>
            <ul className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
              {content.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-3 text-sm leading-6 text-gray-600 dark:text-gray-300"
                >
                  <span
                    className="mt-[0.65rem] h-px w-4 shrink-0 bg-primary"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="mx-auto max-w-5xl px-5 md:px-8">
            <section
              id="quick-start"
              className="scroll-mt-28 border-t border-border py-12 md:py-16"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-dark dark:text-primary-light">
                {content.quickstart.eyebrow}
              </p>
              <h2 className="display-title mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
                {content.quickstart.title}
              </h2>
              <p className="prose-copy mt-4 text-base leading-7 text-gray-600 dark:text-gray-300">
                {content.quickstart.intro}
              </p>

              <ol className="mt-7 grid gap-4 md:grid-cols-3">
                {content.quickstart.steps.map((step) => (
                  <li
                    key={step.step}
                    className="rounded-2xl border border-border bg-background-secondary/50 p-5"
                  >
                    <span className="inline-flex rounded-full border border-primary/25 bg-primary-ultra-light/60 px-2.5 py-0.5 text-xs font-semibold text-primary-dark dark:text-primary-light">
                      {step.step}
                    </span>
                    <h3 className="mt-3 text-base font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>

              <p className="mt-5 rounded-xl border border-primary/25 bg-primary-ultra-light/50 p-4 text-sm leading-6 text-foreground">
                {content.quickstart.note}
              </p>
            </section>

            {content.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 border-t border-border py-12 md:py-16"
              >
                <h2 className="display-title text-2xl font-semibold tracking-tight md:text-3xl">
                  {section.title}
                </h2>
                <p className="prose-copy mt-4 text-base leading-7 text-gray-600 dark:text-gray-300">
                  {section.intro}
                </p>

                {section.bullets.length > 0 ? (
                  <ul className="mt-5 space-y-2.5 text-sm leading-6 text-gray-700 dark:text-gray-200">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span
                          className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {section.note ? (
                  <p className="mt-5 rounded-xl border border-primary/25 bg-primary-ultra-light/50 p-4 text-sm leading-6 text-foreground">
                    {section.note}
                  </p>
                ) : null}

                {section.snippets.length > 0 ? (
                  <details className="group mt-6 rounded-2xl border border-border bg-background-secondary/30 p-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-foreground">
                      <span>{section.advancedSummary}</span>
                      <span
                        className="text-xs font-medium text-muted-foreground transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      >
                        ▾
                      </span>
                    </summary>
                    <div className="mt-4 border-t border-border/70 pt-4">
                      <p className="text-xs leading-6 text-muted-foreground">
                        {section.advancedNote}
                      </p>
                      {section.snippets.map((snippet) => (
                        <McpCodeBlock
                          key={snippet.label}
                          label={snippet.label}
                          code={snippet.code}
                          copyLabel={content.labels.copyButton}
                          copiedLabel={content.labels.copiedLabel}
                          failedLabel={content.labels.copyFailedLabel}
                        />
                      ))}
                    </div>
                  </details>
                ) : null}
              </section>
            ))}

            <section
              id="capabilities"
              className="scroll-mt-28 border-t border-border py-12 md:py-16"
            >
              <h2
                id="capabilities-heading"
                className="display-title text-2xl font-semibold tracking-tight md:text-3xl"
              >
                {content.capabilitiesHeading}
              </h2>
              <p className="prose-copy mt-4 text-base leading-7 text-gray-600 dark:text-gray-300">
                {content.capabilitiesIntro}
              </p>

              <div
                tabIndex={0}
                role="region"
                aria-labelledby="capabilities-heading"
                className="jd-table-region mt-8"
              >
                <table
                  className="jd-responsive-table w-full border-collapse text-left text-sm"
                  style={responsiveTableVars}
                >
                  <thead className="border-b border-border bg-background-secondary/70 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th scope="col" className="px-4 py-3">
                        {content.capabilitiesHeaders[0]}
                      </th>
                      <th scope="col" className="px-4 py-3">
                        {content.capabilitiesHeaders[1]}
                      </th>
                      <th scope="col" className="px-4 py-3">
                        {content.capabilitiesHeaders[2]}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {content.capabilitiesRows.map((row) => (
                      <tr key={row.domain}>
                        <th scope="row" className="px-4 py-3.5 font-semibold text-foreground">
                          {row.domain}
                        </th>
                        <td className="px-4 py-3.5 font-mono text-xs text-primary-dark dark:text-primary-light">
                          {row.tools}
                        </td>
                        <td className="px-4 py-3.5 text-gray-600 dark:text-gray-300">
                          {row.summary}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-10">
                <h3 className="text-lg font-semibold">{content.promptsHeading}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                  {content.promptsIntro}
                </p>
                {content.starterPrompts.map((prompt) => (
                  <McpCodeBlock
                    key={prompt.label}
                    label={prompt.label}
                    code={prompt.code}
                    copyLabel={content.labels.copyButton}
                    copiedLabel={content.labels.copiedLabel}
                    failedLabel={content.labels.copyFailedLabel}
                  />
                ))}
              </div>
            </section>

            <section
              id="faq"
              className="scroll-mt-28 border-t border-border py-12 md:py-16"
            >
              <h2 className="display-title text-2xl font-semibold tracking-tight md:text-3xl">
                {content.faqHeading}
              </h2>
              <div className="mt-6 space-y-4">
                {content.faq.map((item) => (
                  <details
                    key={item.question}
                    data-faq-item="true"
                    className="group rounded-2xl border border-border bg-background-secondary/40 p-5"
                  >
                    <summary className="cursor-pointer list-none font-semibold text-foreground">
                      {item.question}
                    </summary>
                    <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section className="border-t border-border py-12 md:py-16">
              <h2 className="display-title text-2xl font-semibold tracking-tight">
                {content.relatedHeading}
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {content.related.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-2xl border border-border p-5 transition-colors hover:border-primary"
                  >
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                      {item.description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            <section className="border-t border-border py-12 md:py-16">
              <div className="rounded-3xl border border-border bg-background-secondary/60 p-8 md:p-10">
                <h2 className="display-title text-2xl font-semibold tracking-tight md:text-3xl">
                  {content.labels.ctaTitle}
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-300">
                  {content.labels.ctaDescription}
                </p>
                <AppStoreCTA
                  location="article"
                  pageId="help/mcp-setup"
                  label={content.labels.ctaLabel}
                  className="mt-6"
                />
              </div>
            </section>
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
