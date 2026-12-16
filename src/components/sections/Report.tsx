import { report } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { T } from "@/components/ui/T";

export function Report() {
  return (
    <section id="report" aria-labelledby="report-title" className="py-[var(--section)]">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <SectionHeading id="report-title" strong={report.title} quiet={report.quiet} intro={report.intro} />
        <figure aria-label="Example monthly report" className="panel p-6 sm:p-8">
          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
            <p className="font-display text-h3 font-semibold">Monthly report</p>
            <p className="text-small text-ink-3">
              <T>{report.month}</T>
            </p>
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-4">
            {report.metrics.map((m) => (
              <div key={m.label} className="bg-surface p-4">
                <dt className="text-tiny text-ink-3">{m.label}</dt>
                <dd className="mt-2 font-display text-[32px] font-semibold leading-none tracking-[-0.03em] tabular-nums">
                  <T>{m.value}</T>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 rounded-sm bg-bg-alt px-4 py-3 text-small text-ink-2">
            <T>{report.next}</T>
          </p>
        </figure>
      </div>
    </section>
  );
}
