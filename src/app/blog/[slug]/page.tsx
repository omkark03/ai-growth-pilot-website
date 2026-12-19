import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPost, postHref, getCategory, getAuthor, headingId, blogPage, readMinutes } from "@/content/blog";
import { domain, routes, extProps } from "@/content/links";
import { plain } from "@/components/ui/T";
import { Arrow } from "@/components/ui/Arrow";
import { PostCover } from "@/components/blog/PostCover";
import { PostBody } from "@/components/blog/PostBody";
import { PostCard, Meta } from "@/components/blog/PostCard";
import { Toc } from "@/components/blog/Toc";
import { CopyLink } from "@/components/blog/CopyLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { Inline } from "@/components/blog/Inline";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  return p ? { title: `${p.title} | AI Growth Pilot`, description: p.description, alternates: { canonical: postHref(p.slug) }, openGraph: { type: "article", title: p.title, description: p.description } } : {};
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const author = getAuthor(p.author);
  const category = getCategory(p.category);
  const toc = [...p.body.filter((b) => b.type === "h2").map((b) => ({ id: headingId(b.text), text: b.text })), ...(p.faq.length ? [{ id: "faq", text: "Questions" }] : [])];
  const i = posts.findIndex((x) => x.slug === p.slug);
  const [newer, older] = [posts[i - 1], posts[i + 1]];
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);

  // Structured data for search engines (article + FAQ)
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: p.title,
      description: p.description,
      datePublished: p.date,
      author: { "@type": "Person", name: author.name },
      publisher: { "@type": "Organization", name: "AI Growth Pilot" },
      mainEntityOfPage: `${domain}${postHref(p.slug)}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
    },
  ];

  return (
    <article className="container-site py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* One shared column: header, cover and body all start on the same left edge */}
      <div className="mx-auto max-w-[64rem]">
        <nav aria-label="Breadcrumb" className="text-small text-ink-3">
          <Link href={routes.blog} className="hover:text-ink">
            Blog
          </Link>
          <span aria-hidden> / </span>
          <span>{category.name}</span>
        </nav>
        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">{category.name}</p>
        <h1 className="mt-3 max-w-[56rem] font-display text-[clamp(2.1rem,4.6vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em]">{p.title}</h1>
        <p className="mt-5 max-w-[46rem] text-lead text-ink-2">{p.description}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
          <Meta post={p} author={`${author.name}, ${author.role}`} initials={author.initials} />
          <CopyLink />
        </div>
      </div>

      <PostCover post={p} className="mx-auto mt-10 max-w-[64rem] rounded-xl" />

      <div className="mx-auto mt-14 grid max-w-[64rem] gap-14 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="min-w-0 max-w-[44rem]">
          {/* Short answer first */}
          <section aria-label="In short" className="rounded-lg border border-line bg-surface p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">In short</p>
            <ul className="mt-3 grid gap-2.5 text-[16px] text-ink-2">
              {p.summary.map((s) => (
                <li key={s} className="flex gap-3">
                  <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>
                    <Inline text={s} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <PostBody blocks={p.body} />

          {p.faq.length > 0 && (
            <section aria-labelledby="faq" className="mt-16">
              <h2 id="faq" className="anchor font-display text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tracking-[-0.025em]">
                Frequently asked questions
              </h2>
              <div className="mt-6 divide-y divide-line border-y border-line">
                {p.faq.map((f) => (
                  <details key={f.q} className="group py-1">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-ink-3 transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="pb-5 text-[16px] leading-relaxed text-ink-2">
                      <Inline text={f.a} />
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Author */}
          <aside className="mt-16 flex gap-5 rounded-lg border border-line bg-surface p-6">
            <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-ink font-display font-semibold text-bg">
              {author.initials}
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">Written by</p>
              <p className="mt-1 font-semibold">{author.name}</p>
              <p className="text-small text-ink-3">{author.role}</p>
              <p className="mt-2 text-small text-ink-2">
                <Inline text={author.bio} />
              </p>
              <Link href={routes.about} className="mt-2 inline-block text-small font-medium text-accent-text hover:underline">
                About us
              </Link>
            </div>
          </aside>

          {/* Previous / next */}
          {(older || newer) && (
            <nav aria-label="More posts" className="mt-8 grid gap-4 sm:grid-cols-2">
              {older ? (
                <Link href={postHref(older.slug)} className="rounded-lg border border-line p-5 transition-colors hover:border-ink-3">
                  <span className="text-tiny text-ink-3">← Previous</span>
                  <span className="mt-1 block font-semibold leading-snug">{older.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {newer && (
                <Link href={postHref(newer.slug)} className="rounded-lg border border-line p-5 text-right transition-colors hover:border-ink-3">
                  <span className="text-tiny text-ink-3">Next →</span>
                  <span className="mt-1 block font-semibold leading-snug">{newer.title}</span>
                </Link>
              )}
            </nav>
          )}
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-28 grid gap-8">
            <Toc items={toc} label="On this page" />
            <div className="rounded-lg border border-line bg-surface p-5">
              <p className="font-semibold">{blogPage.cta.primary}</p>
              <p className="mt-1 text-small text-ink-2">We&apos;ll look at your website and Google profile with you.</p>
              <a href={routes.book} {...extProps(routes.book)} className="mt-4 inline-flex items-center gap-1.5 text-small font-semibold text-accent-text hover:underline">
                Pick a time <Arrow className="size-3.5" />
              </a>
            </div>
            <p className="text-tiny text-ink-3">{readMinutes(p)} min read</p>
          </div>
        </aside>
      </div>

      {more.length > 0 && (
        <section aria-labelledby="more-title" className="mt-28 border-t border-line pt-14">
          <div className="flex items-end justify-between">
            <h2 id="more-title" className="font-display text-[1.75rem] font-semibold tracking-[-0.025em]">
              Keep reading
            </h2>
            <Link href={routes.blog} className="text-small font-medium text-accent-text hover:underline">
              All posts
            </Link>
          </div>
          <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((x) => (
              <PostCard key={x.slug} post={x} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-24">
        <CtaBand text={blogPage.cta} />
      </div>
    </article>
  );
}
