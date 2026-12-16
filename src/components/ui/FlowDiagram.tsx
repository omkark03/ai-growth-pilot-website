"use client";

import { useEffect, useState } from "react";

/**
 * House illustration style: a node-flow diagram on a dotted canvas.
 * White rounded nodes, hairline connectors, one dark "key step" node,
 * live signal dots that travel along the lines (off for reduced motion).
 *
 * Coordinates are on a 1000 x H grid; nodes are HTML (crisp text), lines are SVG.
 */

export type FlowNode = {
  id: string;
  x: number; // centre x (0-1000)
  y: number; // centre y (0-H)
  w?: number;
  h?: number;
  kind?: "doc" | "box" | "key" | "result";
  title?: string;
  sub?: string;
  caption?: string; // text under the node
  tag?: string; // small chip inside doc/result nodes
};

export type FlowEdge = { from: string; to: string };

const DEFAULT: Record<NonNullable<FlowNode["kind"]>, [number, number]> = {
  doc: [130, 80],
  box: [170, 100],
  key: [130, 76],
  result: [110, 140],
};

function size(n: FlowNode): [number, number] {
  const [w, h] = DEFAULT[n.kind ?? "box"];
  return [n.w ?? w, n.h ?? h];
}

export function FlowDiagram({
  nodes,
  edges,
  height = 420,
  label,
  className = "",
}: {
  nodes: FlowNode[];
  edges: FlowEdge[];
  height?: number;
  label: string; // plain-language description for screen readers
  className?: string;
}) {
  const [motion, setMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setMotion(!mq.matches);
    const on = () => setMotion(!mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const paths = edges.map((e, i) => {
    const a = byId[e.from];
    const b = byId[e.to];
    const [aw] = size(a);
    const [bw] = size(b);
    const x1 = a.x + aw / 2;
    const x2 = b.x - bw / 2;
    const mid = (x1 + x2) / 2;
    return { id: `p${i}`, d: `M${x1},${a.y} C${mid},${a.y} ${mid},${b.y} ${x2},${b.y}`, x1, y1: a.y, x2, y2: b.y };
  });

  return (
    <div className={`dot-grid overflow-x-auto rounded-xl border border-line ${className}`}>
      <figure role="img" aria-label={label} className="relative mx-auto min-w-[720px]" style={{ aspectRatio: `1000 / ${height}` }}>
        <svg viewBox={`0 0 1000 ${height}`} className="absolute inset-0 size-full" aria-hidden>
          {paths.map((p) => (
            <path key={p.id} id={p.id} d={p.d} fill="none" stroke="var(--line)" strokeWidth="2" />
          ))}
          {paths.map((p, i) => (
            <g key={`d${i}`}>
              {/* joint dots at both ends */}
              {[
                [p.x1, p.y1],
                [p.x2, p.y2],
              ].map(([x, y], j) => (
                <g key={j}>
                  <circle cx={x} cy={y} r="7" fill="var(--signal)" opacity=".18" />
                  <circle cx={x} cy={y} r="4" fill="var(--signal)" />
                </g>
              ))}
              {motion && (
                <circle r="4.5" fill="var(--signal)">
                  <animateMotion dur="2.6s" begin={`${i * 0.45}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.2 1">
                    <mpath href={`#${p.id}`} />
                  </animateMotion>
                </circle>
              )}
            </g>
          ))}
        </svg>

        {nodes.map((n) => {
          const [w, h] = size(n);
          const style = {
            left: `${((n.x - w / 2) / 1000) * 100}%`,
            top: `${((n.y - h / 2) / height) * 100}%`,
            width: `${(w / 1000) * 100}%`,
            height: `${(h / height) * 100}%`,
          };
          const kind = n.kind ?? "box";
          return (
            <div key={n.id} className="absolute" style={style} aria-hidden>
              {kind === "doc" && (
                <div className="flex size-full flex-col justify-center gap-[9%] rounded-md border border-line bg-surface px-[10%] shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="h-[7px] w-2/5 rounded-full bg-signal/70" />
                    {n.tag && <span className="text-[clamp(9px,1.1vw,13px)] font-semibold text-ink">{n.tag}</span>}
                  </div>
                  <span className="h-[5px] w-4/5 rounded-full bg-line" />
                  <span className="h-[5px] w-3/5 rounded-full bg-line" />
                </div>
              )}
              {kind === "box" && (
                <div className="grid size-full place-content-center rounded-md border border-line bg-surface px-2 text-center shadow-sm">
                  <span className="font-display text-[clamp(11px,1.5vw,18px)] font-semibold leading-tight">{n.title}</span>
                  {n.sub && <span className="mt-0.5 text-[clamp(9px,1.15vw,14px)] text-ink-2">{n.sub}</span>}
                </div>
              )}
              {kind === "key" && (
                <div className="grid size-full place-content-center rounded-md bg-brand-deep px-2 text-center text-brand-ink shadow-md">
                  <span className="font-display text-[clamp(11px,1.5vw,18px)] font-semibold leading-tight">{n.title}</span>
                  {n.sub && <span className="mt-0.5 text-[clamp(9px,1.15vw,14px)] opacity-70">{n.sub}</span>}
                </div>
              )}
              {kind === "result" && (
                <div className="flex size-full flex-col justify-center gap-[7%] rounded-md border-2 border-signal/50 bg-surface px-[12%] shadow-sm">
                  <span className="h-[6px] w-4/5 rounded-full bg-ink" />
                  <span className="h-[5px] w-full rounded-full bg-line" />
                  <span className="h-[5px] w-3/4 rounded-full bg-line" />
                  {n.tag && (
                    <span className="mt-1 w-fit rounded-xs bg-tint px-1.5 py-0.5 text-[clamp(8px,1vw,12px)] font-medium text-brand">{n.tag}</span>
                  )}
                </div>
              )}
              {n.caption && (
                <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-[clamp(10px,1.2vw,14px)] text-ink-2">
                  {n.caption}
                </span>
              )}
            </div>
          );
        })}
      </figure>
    </div>
  );
}
