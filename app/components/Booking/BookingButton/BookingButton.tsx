"use client";

import type { ReactNode } from "react";
import { useBooking } from "../BookingProvider/BookingProvider";

type Props = {
  children: ReactNode;
  className?: string;
  property?: string;
};

export default function BookingButton({ children, className, property }: Props) {
  const { openBooking } = useBooking();

  return (
    <button type="button" className={className} onClick={() => openBooking(property)}>
      {children}
    </button>
  );
}
