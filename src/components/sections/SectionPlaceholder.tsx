/** Stand-in for a section that is planned but not built yet. */
export function SectionPlaceholder({ index, name, id }: { index: number; name: string; id: string }) {
  return (
    <section id={id} className="container-site py-3">
      <div className="flex items-center gap-4 rounded-card border border-dashed border-line px-6 py-8 text-ink-2">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-bg-alt text-sm tabular-nums">{index}</span>
        <div>
          <p className="font-medium text-ink">{name}</p>
          <p className="text-sm">Planned section, not built yet</p>
        </div>
      </div>
    </section>
  );
}
