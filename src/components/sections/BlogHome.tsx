import Link from "next/link";
import { posts } from "@/content/blog";
import { blogHome as c } from "@/content/home";
import { routes } from "@/content/links";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PostCard } from "@/components/blog/PostCard";
import { Arrow } from "@/components/ui/Arrow";

/** Latest 3 blog posts. */
export function BlogHome() {
  return (
    <section id="blog" aria-labelledby="blog-title" className="py-[var(--section)]">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="blog-title" strong={c.title} quiet={c.quiet} />
          <Link href={routes.blog} className="inline-flex items-center gap-2 font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-brand">
            {c.allLink} <Arrow />
          </Link>
        </div>
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
