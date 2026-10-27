"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { Plus } from "lucide-react";
import type { Faq } from "@/content/faqs";

const subscribeHash = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

/** One group of questions at a time keeps the section within a single screen. Deep links: #faq-<n>. */
export function FaqTabs({ groups }: { groups: { title: string; items: Faq[] }[] }) {
  const uid = useId();
  const hash = useSyncExternalStore(subscribeHash, () => location.hash, () => "");
  const [picked, setPicked] = useState<number | null>(null);
  const fromHash = /^#faq-(\d+)$/.exec(hash)?.[1];
  const active = picked ?? (fromHash !== undefined ? Math.min(Number(fromHash), groups.length - 1) : 0);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : groups.length - 1)) % groups.length;
    setPicked(next);
    document.getElementById(`faq-${next}`)?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Question topics" onKeyDown={onKeyDown} className="flex flex-wrap gap-tight">
        {groups.map((g, i) => (
          <button
            key={g.title}
            id={`faq-${i}`}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-controls={`${uid}-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setPicked(i)}
            className="min-h-11 cursor-pointer rounded-full border border-ink/15 px-5 text-sm font-semibold transition-colors hover:border-ink aria-selected:border-ink aria-selected:bg-ink aria-selected:text-foam"
          >
            {g.title}
          </button>
        ))}
      </div>

      {groups.map((g, i) => (
        <div
          key={g.title}
          id={`${uid}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`faq-${i}`}
          hidden={active !== i}
          className="mt-tight border-t border-ink/10"
        >
          {g.items.map((f) => (
            <details key={f.q} className="group border-b border-ink/10">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-tight py-3.5 text-[1.05rem] font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-5 shrink-0 text-deep transition-transform duration-300 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="max-w-[62ch] pb-4 text-ink/70">{f.a}</p>
            </details>
          ))}
        </div>
      ))}
    </div>
  );
}
