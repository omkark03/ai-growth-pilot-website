"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { type Post, blogPage as c, postHref, getCategory, readMinutes, formatDate, topics } from "@/content/blog";
import { PostCard } from "./PostCard";
import { PostCover } from "./PostCover";

/** Search + topic tabs + featured/latest + all posts. Filtering happens in the browser (no CMS yet). */
export function BlogIndex({ posts }: { posts: Post[] }) {
  const [topic, setTopic] = useState("all");
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const list = useMemo(
    () => posts.filter((p) => (topic === "all" || p.category === topic) && (!query || `${p.title} ${p.description}`.toLowerCase().includes(query))),
    [posts, topic, query],
  );
  const showFeatured = topic === "all" && !query && posts.length > 1;
  const [featured, ...latest] = posts;
  const tabs = [{ id: "all", name: c.all }, ...topics.map((t) => ({ id: t.id, name: t.name }))];

  return (
    <>
      <div className="mt-10 flex flex-col gap-5 border-b border-line md:flex-row md:items-end md:justify-between">
        <div role="tablist" aria-label="Topics" className="-mb-px flex gap-6 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={topic === t.id}
              onClick={() => setTopic(t.id)}
              className="shrink-0 border-b-2 border-transparent pb-3.5 text-small font-medium text-ink-3 transition-colors hover:text-ink aria-selected:border-ink aria-selected:text-ink"
            >
              {t.name}
            </button>
          ))}
        </div>
        <label className="relative mb-4 block w-full md:w-72">
          <span className="sr-only">{c.searchPlaceholder}</span>
          <MagnifyingGlass aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-3" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            maxLength={80}
            placeholder={c.searchPlaceholder}
            className="h-11 w-full rounded-full border border-line bg-surface pl-10 pr-4 text-[15px] placeholder:text-ink-3 focus:border-ink-3 focus:outline-none"
          />
        </label>
      </div>

      {showFeatured && (
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
          <PostCard post={featured} size="lg" />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">{c.latest}</p>
            <ul className="mt-4 divide-y divide-line">
              {latest.slice(0, 4).map((p) => (
                <li key={p.slug} className="group relative flex gap-4 py-5 first:pt-2">
                  <PostCover post={p} className="w-32 shrink-0 rounded-md sm:w-36" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent-text">{getCategory(p.category).name}</p>
                    <Link href={postHref(p.slug)} className="mt-1 block font-display text-[16px] font-semibold leading-snug after:absolute after:inset-0 group-hover:text-accent-text">
                      {p.title}
                    </Link>
                    <p className="mt-1.5 text-tiny text-ink-3">
                      {formatDate(p.date)} · {readMinutes(p)} min read
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <section aria-label={c.all} className={showFeatured ? "mt-24" : "mt-12"}>
        {showFeatured && (
          <div className="flex items-end justify-between border-b border-line pb-4">
            <h2 className="font-display text-[1.75rem] font-semibold tracking-[-0.025em]">{c.all}</h2>
            <span className="text-small text-ink-3">
              {posts.length} {posts.length === 1 ? "guide" : "guides"}
            </span>
          </div>
        )}
        {list.length ? (
          <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        ) : (
          <p className="mt-10 text-ink-2">{c.empty}</p>
        )}
      </section>
    </>
  );
}
