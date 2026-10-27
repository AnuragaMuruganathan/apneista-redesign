"use client";

import { useEffect, useId, useRef } from "react";
import { MessageCircle, Mail, X } from "lucide-react";
import { site, whatsappLink } from "@/content/site";
import { courses } from "@/content/courses";
import { trips } from "@/content/trips";
import { lockScroll, unlockScroll } from "@/lib/scroll";

export const bookingOptions: { group: string; options: { value: string; label: string }[] }[] = [
  { group: "Courses", options: courses.map((c) => ({ value: c.id, label: `${c.name} · ${c.title}` })) },
  {
    group: "Training",
    options: [
      { value: "training-group", label: "Training group" },
      { value: "safety-assessment", label: "Safety assessment" },
      { value: "boat-dives", label: "Boat dives" },
      { value: "coaching", label: "Personal coaching" },
    ],
  },
  { group: "Trips", options: trips.map((t) => ({ value: t.id, label: t.name })) },
  { group: "Other", options: [{ value: "question", label: "Just a question" }] },
];

const labelFor = (value: string) =>
  bookingOptions.flatMap((g) => g.options).find((o) => o.value === value)?.label ?? "a question";

type Props = { open: boolean; session: number; interest: string; onClose: () => void };

export function BookingSheet({ open, session, interest, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  // Once something is typed, a stray click on the backdrop no longer throws it away.
  const dirty = useRef(false);
  const formId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dirty.current = false;
      dialog.showModal();
      lockScroll();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const compose = (form: HTMLFormElement) => {
    const data = new FormData(form);
    const lines = [
      `Hi Apneista! I'm ${data.get("name") || "interested"} and I'd like to book ${labelFor(String(data.get("interest")))}.`,
      data.get("dates") ? `Dates: ${data.get("dates")}` : "",
      data.get("people") ? `People: ${data.get("people")}` : "",
      data.get("message") ? String(data.get("message")) : "",
    ];
    return lines.filter(Boolean).join("\n");
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.open(whatsappLink(compose(e.currentTarget)), "_blank", "noopener,noreferrer");
  };

  const onEmail = () => {
    const form = document.getElementById(formId) as HTMLFormElement | null;
    if (!form || !form.reportValidity()) return;
    const subject = `Booking: ${labelFor(String(new FormData(form).get("interest")))}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(compose(form))}`;
  };

  const field =
    "w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-base text-foam placeholder:text-white/60 transition-colors focus:border-sky";

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${formId}-title`}
      onClose={() => {
        unlockScroll();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && !dirty.current) ref.current?.close();
      }}
      className="booking-sheet m-0 ml-auto h-dvh max-h-dvh w-full max-w-[520px] bg-trench p-0 text-foam backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5 sm:px-8">
          <h2 id={`${formId}-title`} className="text-2xl font-light">
            Book your dive
          </h2>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/10"
            aria-label="Close booking form"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <form
          key={session}
          id={formId}
          onSubmit={onSubmit}
          onInput={() => {
            dirty.current = true;
          }}
          className="flex flex-1 flex-col gap-tight overflow-y-auto px-6 py-6 sm:px-8" data-lenis-prevent>
          <p className="text-sm text-white/65">Send us your plans on WhatsApp. We reply within one business day.</p>

          <label className="grid gap-tight">
            <span className="text-sm font-semibold">Name</span>
            <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
          </label>

          <label className="grid gap-tight">
            <span className="text-sm font-semibold">I’m interested in</span>
            <select name="interest" defaultValue={interest || "level-1"} className={`${field} cursor-pointer`}>
              {bookingOptions.map((g) => (
                <optgroup key={g.group} label={g.group} className="bg-trench">
                  {g.options.map((o) => (
                    <option key={o.value} value={o.value} className="bg-trench">
                      {o.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-[1fr_7rem] gap-tight">
            <label className="grid gap-tight">
              <span className="text-sm font-semibold">Preferred dates</span>
              <input name="dates" className={field} placeholder="e.g. 12–14 March" />
            </label>
            <label className="grid gap-tight">
              <span className="text-sm font-semibold">People</span>
              <input name="people" type="number" min={1} max={20} defaultValue={1} inputMode="numeric" className={field} />
            </label>
          </div>

          <label className="grid gap-tight">
            <span className="text-sm font-semibold">
              Message <span className="font-normal text-white/65">(optional)</span>
            </span>
            <textarea name="message" rows={3} className={`${field} resize-none`} placeholder="Experience, questions, anything else" />
          </label>

          <div className="mt-auto grid gap-tight pt-2">
            <button type="submit" className="btn btn-light w-full">
              <MessageCircle className="size-5" aria-hidden />
              Send on WhatsApp
            </button>
            <button type="button" onClick={onEmail} className="btn btn-ghost w-full">
              <Mail className="size-5" aria-hidden />
              Email instead
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
