import type { Metadata } from "next";
import Link from "next/link";
import { blogPage as c, posts, topics, postHref } from "@/content/blog";
import { T } from "@/components/ui/T";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { CtaBand } from "@/components/ui/CtaBand";
import { seo } from "@/content/seo";

export const metadata: Metadata = { ...seo.blog, description: c.intro };

export default function BlogPage() {
  return (
    <div className="container-site py-16 sm:py-20">
      <header className="max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">{c.label}</p>
        <h1 className="mt-4 font-display text-h1 font-semibold">
          <T>{c.title}</T>
        </h1>
        <p className="mt-5 max-w-xl text-lead text-ink-2">{c.intro}</p>
      </header>

      <BlogIndex posts={posts} />

      <section aria-labelledby="topics-title" className="mt-28">
        <h2 id="topics-title" className="font-display text-[1.75rem] font-semibold tracking-[-0.025em]">
          {c.topics}
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => (
            <div key={t.id} className="glow-card rounded-lg border border-line bg-surface p-6">
              <p className="flex items-center justify-between font-display text-[18px] font-semibold">
                {t.name}
                <span className="rounded-xs bg-bg-alt px-2 py-0.5 text-tiny font-medium text-ink-3">{t.posts.length}</span>
              </p>
              <p className="mt-1 text-small text-ink-3">{t.line}</p>
              <ul className="mt-5 grid gap-3">
                {t.posts.map((p) => (
                  <li key={p.slug}>
                    <Link href={postHref(p.slug)} className="text-small leading-snug text-ink-2 transition-colors hover:text-accent-text">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-28">
        <CtaBand text={c.cta} />
      </div>
    </div>
  );
}
