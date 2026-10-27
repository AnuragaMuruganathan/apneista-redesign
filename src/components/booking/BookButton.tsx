"use client";

import { useBooking } from "./BookingProvider";

type Props = {
  interest?: string;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
};

export function BookButton({ interest, className = "btn btn-light", onClick, children }: Props) {
  const { openBooking } = useBooking();
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={() => {
        onClick?.();
        openBooking(interest);
      }}
    >
      {children}
    </button>
  );
}
