import type { Product } from "@/content/products";

const leads = [
  { n: "Priya S.", note: "Kitchen sink leak", t: "2m", src: "Google", c: "bg-[#1e8e3e]", unread: true },
  { n: "Daniel K.", note: "Quote for new water heater", t: "18m", src: "WhatsApp", c: "bg-[#25a35a]" },
  { n: "Maria L.", note: "Booking for Saturday", t: "1h", src: "Website", c: "bg-[#1a5fd0]" },
];

function Inbox() {
  return (
    <div className="w-[88%] max-w-[26rem] overflow-hidden rounded-lg bg-white text-[13px] text-[#14212b] shadow-lg">
      <div className="flex items-center justify-between border-b border-[#eee] px-4 py-3">
        <b className="text-[15px] font-semibold">All leads</b>
        <span className="rounded-sm bg-[#ff6b6b] px-2 py-0.5 text-[11px] font-semibold text-white">3 new</span>
      </div>
      {leads.map((l) => (
        <div key={l.n} className="flex items-center gap-3 border-b border-[#f1f1f1] px-4 py-3 last:border-0">
          <span className="grid size-8 place-items-center rounded-full bg-[#fdf1ea] text-[12px] font-semibold">{l.n[0]}</span>
          <span className="flex-1">
            <b className="block font-semibold">{l.n}</b>
            <span className="text-[#5d6770]">{l.note}</span>
          </span>
          <span className="grid justify-items-end gap-1">
            <span className="text-[11px] text-[#8a939b]">{l.t}</span>
            <span className={`rounded-xs px-1.5 py-0.5 text-[10px] font-semibold text-white ${l.c}`}>{l.src}</span>
          </span>
          {l.unread && <span className="size-2 rounded-full bg-[#ff6b6b]" />}
        </div>
      ))}
    </div>
  );
}

function Chat() {
  return (
    <div className="w-[88%] max-w-[26rem] rounded-lg bg-white p-4 text-[13px] text-[#14212b] shadow-lg">
      <div className="flex items-center gap-3 border-b border-[#eee] pb-3">
        <span className="grid size-9 place-items-center rounded-full bg-[#0f766e] text-[12px] font-semibold text-white">AI</span>
        <b className="flex-1 text-[15px] font-semibold">Assistant</b>
        <span className="flex items-center gap-1 text-[11px] text-[#0f766e]">
          <i className="size-1.5 rounded-full bg-[#1e8e3e]" /> Online
        </span>
      </div>
      <div className="grid gap-2 py-3">
        <p className="w-fit max-w-[80%] rounded-md bg-[#fdf1ea] px-3 py-2">Hi! Are you open on Sunday?</p>
        <p className="ml-auto w-fit max-w-[80%] rounded-md bg-[#0f766e] px-3 py-2 text-white">Yes, 10 to 4. Want me to book you in?</p>
        <p className="w-fit max-w-[80%] rounded-md bg-[#fdf1ea] px-3 py-2">Yes please, 11 AM</p>
      </div>
      <div className="flex items-center justify-between rounded-md border border-[#eee] px-3 py-2 text-[#8a939b]">
        Type a message <span className="font-semibold text-[#0f766e]">Send</span>
      </div>
    </div>
  );
}

/** Product UI on a deep gradient panel. Swap for a real screenshot when ready. */
export function ProductShot({ shot = "inbox" }: { shot?: Product["shot"] }) {
  return (
    <div aria-hidden className="grid aspect-[16/10] place-items-center overflow-hidden rounded-lg bg-[radial-gradient(120%_120%_at_20%_100%,var(--brand)_0%,var(--brand-deep)_55%,#1d1d1b_130%)] p-6">
      {shot === "inbox" ? <Inbox /> : <Chat />}
    </div>
  );
}
