"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import ContactForm from "../../Contact/ContactForm/ContactForm";
import styles from "./BookingModal.module.scss";

type Props = {
  open: boolean;
  property: string;
  onClose: () => void;
};

export default function BookingModal({ open, property, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();

    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="booking-title"
    >
      <div className={styles.panel}>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
          ×
        </button>

        <p className={styles.label}>Private viewing</p>
        <h2 id="booking-title" className={styles.title}>
          Book a viewing
        </h2>
        <p className={styles.text}>
          Leave your details and our team will contact you within 24 hours to
          arrange a private viewing.
        </p>

        {open && <ContactForm defaultProperty={property} />}
      </div>
    </dialog>
  );
}
