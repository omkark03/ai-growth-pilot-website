import Link from "next/link";
import { type Post, postHref, getCategory, getAuthor, readMinutes, formatDate } from "@/content/blog";
import { PostCover } from "./PostCover";

/** Card used on /blog and in "Keep reading". */
export function PostCard({ post, size = "md" }: { post: Post; size?: "md" | "lg" }) {
  const author = getAuthor(post.author);
  return (
    <article className="group relative">
      <PostCover post={post} className="transition-transform duration-300 group-hover:-translate-y-1" />
      <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">{getCategory(post.category).name}</p>
      <h3 className={`mt-2 font-display font-semibold leading-snug tracking-[-0.02em] ${size === "lg" ? "text-[clamp(1.6rem,2.8vw,2.25rem)] leading-tight" : "text-[1.2rem]"}`}>
        <Link href={postHref(post.slug)} className="after:absolute after:inset-0 group-hover:text-accent-text">
          {post.title}
        </Link>
      </h3>
      <p className={`mt-2 text-ink-2 ${size === "lg" ? "text-lead" : "line-clamp-2 text-small"}`}>{post.description}</p>
      <Meta post={post} author={author.name} initials={author.initials} />
    </article>
  );
}

export function Meta({ post, author, initials }: { post: Post; author: string; initials: string }) {
  return (
    <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-tiny text-ink-3">
      <span aria-hidden className="grid size-6 place-items-center rounded-full bg-ink text-[10px] font-semibold text-bg">
        {initials}
      </span>
      <span className="font-medium text-ink-2">{author}</span>
      <span aria-hidden>·</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden>·</span>
      <span>{readMinutes(post)} min read</span>
    </p>
  );
}
