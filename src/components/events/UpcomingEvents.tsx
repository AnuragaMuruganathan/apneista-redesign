"use client";

import { useSyncExternalStore } from "react";
import { CalendarDays } from "lucide-react";
import type { DatedEvent } from "@/content/events";

const subscribe = () => () => {};
const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** Dated events filter themselves against the visitor's clock, so stale dates never show. */
export function UpcomingEvents({ events }: { events: DatedEvent[] }) {
  const now = useSyncExternalStore(subscribe, () => Date.now(), () => null);
  if (now === null) return null;
  const upcoming = events.filter((e) => new Date(e.end ?? e.start).getTime() >= now);
  if (!upcoming.length) return null;

  return (
    <ul className="grid gap-tight md:grid-cols-2">
      {upcoming.map((e) => (
        <li key={e.id} className="flex gap-tight rounded-(--radius) bg-white p-5">
          <CalendarDays className="mt-1 size-5 shrink-0 text-deep" aria-hidden />
          <div>
            <p className="text-sm font-semibold text-deep">
              {fmt.format(new Date(e.start))}
              {e.end ? ` – ${fmt.format(new Date(e.end))}` : ""}
            </p>
            <h3 className="text-lg font-semibold">{e.name}</h3>
            <p className="text-ink/70">
              {e.line} · {e.where}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
