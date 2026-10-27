"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { BookingSheet } from "./BookingSheet";

type BookingContextValue = { openBooking: (interest?: string) => void };

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [interest, setInterest] = useState<string>("");
  const [session, setSession] = useState(0);

  const openBooking = useCallback((value?: string) => {
    setInterest(value ?? "");
    setSession((n) => n + 1);
    setOpen(true);
  }, []);

  // /book-now redirects to /?book=1 — open the sheet, then tidy the URL.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("book") !== "1") return;
    params.delete("book");
    const qs = params.toString();
    history.replaceState(null, "", `${location.pathname}${qs ? `?${qs}` : ""}${location.hash}`);
    const id = requestAnimationFrame(() => openBooking());
    return () => cancelAnimationFrame(id);
  }, [openBooking]);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingSheet open={open} session={session} interest={interest} onClose={() => setOpen(false)} />
    </BookingContext.Provider>
  );
}
