import Link from "next/link";
import { site } from "@/content/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { T } from "@/components/ui/T";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-site grid gap-12 py-16 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <BrandLogo height={36} />
          <p className="mt-5 max-w-sm text-body text-ink-2">{site.tagline}</p>
          <dl className="mt-6 grid gap-1 text-small">
            <div className="flex gap-2"><dt className="text-ink-3">Email</dt><dd><T>{site.email}</T></dd></div>
            <div className="flex gap-2"><dt className="text-ink-3">Phone</dt><dd><T>{site.phone}</T></dd></div>
            <div className="flex gap-2"><dt className="text-ink-3">Hours</dt><dd><T>{site.hours}</T></dd></div>
            <div className="flex gap-2"><dt className="text-ink-3">Based in</dt><dd><T>{site.location}</T></dd></div>
          </dl>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {site.footer.map((col) => (
            <div key={col.title}>
              <p className="text-small font-semibold">{col.title}</p>
              <ul className="mt-4 grid gap-2.5">
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-small text-ink-2 transition-colors hover:text-ink">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="container-site flex flex-wrap items-center justify-between gap-4 py-6 text-tiny text-ink-3">
          <p>© {new Date().getFullYear()} AI Growth Pilot. All rights reserved.</p>
          <ul className="flex flex-wrap gap-5">
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="transition-colors hover:text-ink">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
