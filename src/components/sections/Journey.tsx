import { journey } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FlowDiagram } from "@/components/ui/FlowDiagram";
import { Reveal } from "@/components/ui/Reveal";

export function Journey() {
  return (
    <section id="how-it-works" aria-labelledby="journey-title" className="bg-surface py-[var(--section)]">
      <div className="container-site">
        <SectionHeading id="journey-title" strong={journey.title} quiet={journey.quiet} intro={journey.intro} />
        <Reveal className="mt-12">
          <FlowDiagram
            label="A customer searches on Google or Maps, lands on your website, calls or messages, gets a reply within a minute, and books."
            height={360}
            nodes={[
              { id: "g", kind: "doc", x: 105, y: 105, tag: "Google", caption: "Search" },
              { id: "m", kind: "doc", x: 105, y: 255, tag: "Maps", caption: "Maps" },
              { id: "w", kind: "box", x: 370, y: 180, title: "Your website", sub: "fast + clear" },
              { id: "c", kind: "box", x: 590, y: 180, w: 150, title: "Call or message", sub: "any time" },
              { id: "a", kind: "key", x: 775, y: 180, w: 120, title: "Reply", sub: "in 1 minute" },
              { id: "b", kind: "result", x: 925, y: 180, w: 100, tag: "Booked", caption: "New customer" },
            ]}
            edges={[
              { from: "g", to: "w" },
              { from: "m", to: "w" },
              { from: "w", to: "c" },
              { from: "c", to: "a" },
              { from: "a", to: "b" },
            ]}
          />
        </Reveal>
        <ol className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
          {journey.steps.map((s, i) => (
            <li key={s.name} className="border-t border-line pt-5">
              <p className="text-tiny text-ink-3">Step {i + 1}</p>
              <h3 className="mt-1 font-display text-[19px] font-semibold leading-snug tracking-[-0.015em]">{s.name}</h3>
              <p className="mt-2 text-small text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
