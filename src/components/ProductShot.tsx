/** Product screenshot slot: an app-window frame until real screenshots arrive (put them in /public/products). */
export function ProductShot({ index }: { index: number }) {
  return (
    <div aria-hidden className="overflow-hidden rounded-lg border border-line bg-bg-alt">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        {[0, 1, 2].map((d) => (
          <i key={d} className="size-2.5 rounded-full bg-line" />
        ))}
      </div>
      <div className="grid aspect-[16/9] grid-cols-[22%_1fr] gap-3 p-4">
        <div className="grid content-start gap-2 rounded-md bg-surface p-3">
          {[70, 55, 62, 48].map((w, i) => (
            <span key={i} className={`h-2 rounded-xs ${i === index ? "bg-brand" : "bg-line"}`} style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="grid grid-rows-[auto_1fr] gap-3">
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((k) => (
              <span key={k} className="h-12 rounded-md bg-surface" />
            ))}
          </div>
          <div className="grid place-items-center rounded-md bg-surface text-tiny text-ink-3">Product {index + 1} screenshot goes here</div>
        </div>
      </div>
    </div>
  );
}
