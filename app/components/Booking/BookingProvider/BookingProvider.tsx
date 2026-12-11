"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import BookingModal from "../BookingModal/BookingModal";

type BookingContextValue = {
  openBooking: (property?: string) => void;
  setActiveProperty: (property?: string) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used inside BookingProvider");
  }
  return context;
}

export default function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [property, setProperty] = useState("");
  const [modalKey, setModalKey] = useState(0);
  const activeProperty = useRef<string | undefined>(undefined);

  const openBooking = useCallback((slug?: string) => {
    setProperty(slug ?? activeProperty.current ?? "");
    setModalKey((key) => key + 1);
    setIsOpen(true);
  }, []);

  const setActiveProperty = useCallback((slug?: string) => {
    activeProperty.current = slug;
  }, []);

  const closeBooking = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ openBooking, setActiveProperty }),
    [openBooking, setActiveProperty]
  );

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingModal
        key={modalKey}
        open={isOpen}
        property={property}
        onClose={closeBooking}
      />
    </BookingContext.Provider>
  );
}
