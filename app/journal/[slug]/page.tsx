import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  ARTICLES,
  ARTICLES_BY_DATE,
  SITE_URL,
  articleById,
  formatArticleDate,
} from "@/lib/data";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { ReadingProgress } from "@/components/journal/ReadingProgress";
import { ArticleShare } from "@/components/journal/ArticleShare";

/**
 * Journal article page.
 *
 * Built for search and answer engines as much as for readers:
 * - all text is server-rendered and visible without any click or script
 * - "In short" gives the direct answer first
 * - question-style h2s, so each section answers one query
 * - the FAQ is visible on the page and mirrored exactly in FAQPage data
 * - BlogPosting + FAQPage + BreadcrumbList in one JSON-LD graph
 */

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = articleById(slug);
  if (!article) return {};
  const url = `/journal/${article.id}`;
  return {
    title: `${article.title} | Ember & Oak Journal`,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.description,
      publishedTime: article.published,
      modifiedTime: article.updated ?? article.published,
      images: [{ url: article.image, width: 1200, height: 800, alt: article.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = articleById(slug);
  if (!article) notFound();

  const ordered = ARTICLES_BY_DATE;
  const index = ordered.findIndex((a) => a.id === article.id);
  const newer = index > 0 ? ordered[index - 1] : null;
  const older = index < ordered.length - 1 ? ordered[index + 1] : null;
  const related = ordered.filter((a) => a.id !== article.id).slice(0, 2);
  const url = `${SITE_URL}/journal/${article.id}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: article.title,
        description: article.description,
        image: article.image,
        datePublished: article.published,
        dateModified: article.updated ?? article.published,
        author: { "@type": "Organization", name: "Ember & Oak kitchen", url: SITE_URL },
        publisher: { "@type": "Organization", name: "Ember & Oak", url: SITE_URL },
        mainEntityOfPage: url,
        articleSection: article.category,
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: article.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE_URL}/journal` },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
    ],
  };

  let firstParagraph = true;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ReadingProgress />
      <Navbar variant="solid" />
      <main id="main" className="bg-ivory pb-[clamp(80px,10vw,140px)] pt-[112px] lg:pt-[140px]">
        <article>
          <div className="wrap-x">
            <nav aria-label="Breadcrumb" className="mx-auto max-w-3xl">
              <ol className="m-0 flex list-none flex-wrap items-center gap-x-2 p-0 text-[12px] font-bold uppercase tracking-[0.16em] text-faint">
                <li>
                  <Link href="/" className="no-underline hover:text-terra">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/journal" className="no-underline hover:text-terra">Journal</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-muted">{article.category}</li>
              </ol>
            </nav>

            <header className="mx-auto mt-10 max-w-3xl">
              <h1 className="font-display text-[clamp(2.1rem,5.2vw,3.8rem)] font-normal leading-[1.08] tracking-[-0.01em]">
                {article.title}
              </h1>
              <p className="m-0 mt-5 text-[13px] text-muted">
                By the Ember &amp; Oak kitchen · <time dateTime={article.published}>{formatArticleDate(article.published)}</time>
                {article.updated && (
                  <> · Updated <time dateTime={article.updated}>{formatArticleDate(article.updated)}</time></>
                )}{" "}
                · {article.readTime}
              </p>
            </header>
          </div>

          <figure className="wrap-x mt-10">
            <div className="relative mx-auto aspect-[16/10] max-w-5xl overflow-hidden rounded-[3px] sm:aspect-[16/7]">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                sizes="(max-width: 1100px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          </figure>

          <div className="mx-auto mt-12 max-w-[680px] px-5 sm:px-0">
            <aside aria-labelledby="in-short" className="mb-12 border-l-[3px] border-terra bg-parchment px-6 py-6 sm:px-8">
              <h2 id="in-short" className="m-0 mb-3 text-[12px] font-bold uppercase tracking-[0.2em] text-terra">
                In short
              </h2>
              <ul className="m-0 list-none space-y-2.5 p-0">
                {article.summary.map((line) => (
                  <li key={line} className="relative pl-5 text-[16px] leading-[1.6] text-ink">
                    <span aria-hidden="true" className="absolute left-0 top-[0.62em] h-1.5 w-1.5 rotate-45 bg-terra" />
                    {line}
                  </li>
                ))}
              </ul>
            </aside>

            <div className="text-charcoal">
              {article.body.map((block, i) => {
                if (typeof block !== "string") {
                  return (
                    <h2 key={i} className="mb-4 mt-12 font-display text-[clamp(1.45rem,2.6vw,1.8rem)] leading-snug text-ink">
                      {block.h2}
                    </h2>
                  );
                }
                const isFirst = firstParagraph;
                firstParagraph = false;
                return (
                  <div key={i}>
                    <p
                      className={
                        "mb-[1.3em] text-[17.5px] leading-[1.78]" +
                        (isFirst
                          ? " first-letter:float-left first-letter:pr-3 first-letter:pt-1.5 first-letter:font-display first-letter:text-[3.2em] first-letter:leading-[0.85] first-letter:text-terra"
                          : "")
                      }
                    >
                      {block}
                    </p>
                    {isFirst && (
                      <blockquote className="my-10 border-l-[3px] border-terra pl-[22px] font-display text-[23px] italic leading-[1.45] text-ink">
                        {article.pullQuote}
                      </blockquote>
                    )}
                  </div>
                );
              })}
            </div>

            <section aria-labelledby="faq-heading" className="mt-16 border-t border-line pt-10">
              <h2 id="faq-heading" className="m-0 mb-6 font-display text-[clamp(1.5rem,2.8vw,1.9rem)] text-ink">
                Questions guests ask
              </h2>
              <div className="divide-y divide-line border-y border-line">
                {article.faq.map((f) => (
                  <div key={f.q} className="py-5">
                    <h3 className="m-0 mb-1.5 font-sans text-[16px] font-semibold text-ink">{f.q}</h3>
                    <p className="m-0 text-[15.5px] leading-[1.65] text-charcoal">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 bg-espresso px-6 py-6 text-cream sm:px-8">
              <p className="m-0 font-display text-[19px]">Hungry now? Tables open Tuesday to Sunday.</p>
              <Link href="/#reservations" className="btn-primary">
                Reserve a table
              </Link>
            </div>

            <ArticleShare title={article.title} url={url} />
          </div>

          <div className="wrap-x mt-20">
            <h2 className="mx-auto max-w-5xl font-display text-[clamp(1.6rem,3.2vw,2.3rem)] leading-[1.1]">
              More from the journal
            </h2>

            <div className="mx-auto mt-8 grid max-w-5xl gap-10 sm:grid-cols-2">
              {related.map((a) => (
                <Link key={a.id} href={`/journal/${a.id}`} className="group block no-underline">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[3px]">
                    <Image
                      src={a.image}
                      alt={a.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,0.61,0.21,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="m-0 mt-5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-terra">{a.category}</p>
                  <h3 className="mb-2 mt-2 font-display text-[22px] leading-snug transition-colors group-hover:text-terra">
                    {a.title}
                  </h3>
                  <p className="m-0 text-[14.5px] text-muted">{a.excerpt}</p>
                </Link>
              ))}
            </div>

            <nav aria-label="Newer and older articles" className="mx-auto mt-16 grid max-w-5xl gap-6 border-t border-line pt-10 sm:grid-cols-2">
              {older ? (
                <Link href={`/journal/${older.id}`} className="group block no-underline">
                  <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-faint">
                    <ArrowLeft size={14} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
                    Older
                  </span>
                  <span className="mt-2 block font-display text-[20px] leading-snug transition-colors group-hover:text-terra">
                    {older.title}
                  </span>
                </Link>
              ) : (
                <span aria-hidden="true" />
              )}
              {newer && (
                <Link href={`/journal/${newer.id}`} className="group block text-right no-underline">
                  <span className="flex items-center justify-end gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-faint">
                    Newer
                    <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-2 block font-display text-[20px] leading-snug transition-colors group-hover:text-terra">
                    {newer.title}
                  </span>
                </Link>
              )}
            </nav>
          </div>
        </article>
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
