import { reviews as c } from "@/content/home";
import { googleReviews } from "@/content/links";
import { Stars, GoogleG } from "@/components/ui/Stars";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { T, plain } from "@/components/ui/T";
import { ReviewWall } from "./ReviewWall";

// Avatar colours like Google's letter avatars
const avatar = ["#5e6ad2", "#1e8e3e", "#d93025", "#e37400", "#8430ce", "#127c8a", "#b0607e", "#3c6e47"];

export function Reviews() {
  const cards = c.items.map((r, i) => (
    <figure key={i} className="glow-card rounded-lg border border-line bg-surface p-5 shadow-sm">
      <figcaption className="flex items-center gap-3">
        <span aria-hidden className="grid size-10 place-items-center rounded-full font-semibold text-white" style={{ background: avatar[i % avatar.length] }}>
          {plain(r.name).charAt(0)}
        </span>
        <span className="flex-1 text-small">
          <span className="block font-semibold">
            <T>{r.name}</T>
          </span>
          <span className="text-tiny text-ink-3">
            <T>{r.meta}</T>
          </span>
        </span>
        <GoogleG className="size-4" />
      </figcaption>
      <p className="mt-3 flex items-center gap-2">
        <Stars className="size-3.5" />
        <span className="text-tiny text-ink-3">
          <T>{r.when}</T>
        </span>
      </p>
      <blockquote className="mt-2 text-body">
        <T>{r.text}</T>
      </blockquote>
      {"reply" in r && r.reply && (
        <div className="mt-4 rounded-md bg-bg-alt px-4 py-3 text-small">
          <p className="font-semibold">Response from the owner</p>
          <p className="mt-1 text-ink-2">
            <T>{r.reply}</T>
          </p>
        </div>
      )}
    </figure>
  ));

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="overflow-hidden bg-bg-alt py-[var(--section)]">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 id="reviews-title" className="font-display text-h2 font-semibold">
            <span className="block"><T>{c.title}</T></span>
            <span className="block text-ink-3">{c.quiet}</span>
          </h2>
          <div className="flex items-center gap-4 rounded-lg border border-line bg-surface px-5 py-4">
            <GoogleG className="size-8" />
            <div>
              <p className="flex items-center gap-2">
                <span data-count className="font-display text-[28px] font-semibold leading-none">
                  <T>{c.rating}</T>
                </span>
                <Stars className="size-4" />
              </p>
              <p className="mt-1 text-small text-ink-2">
                Based on <T>{c.count}</T> Google reviews ·{" "}
                <ExternalLink href={googleReviews} className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
                  See all
                </ExternalLink>
              </p>
            </div>
          </div>
        </div>
        {c.isSample && <p className="mt-6 text-tiny text-ink-3">Sample reviews for layout only. Real Google reviews replace these before launch.</p>}
        <ReviewWall>{cards}</ReviewWall>
      </div>
    </section>
  );
}
