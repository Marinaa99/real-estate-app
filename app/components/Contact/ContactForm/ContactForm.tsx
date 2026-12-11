"use client";

import { startTransition, useActionState, type FormEvent } from "react";
import { properties } from "@/app/data/properties";
import { sendContact } from "@/app/contact/actions";
import { initialContactState } from "@/app/contact/types";
import styles from "./ContactForm.module.scss";

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  error?: string;
};

function Field({ label, name, type = "text", autoComplete, required, error }: FieldProps) {
  return (
    <label className={styles.field}>
      <span className={styles.fieldLabel}>
        {label}
        {required && " *"}
      </span>
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        className={styles.input}
      />
      {error && <span className={styles.error}>{error}</span>}
    </label>
  );
}

type Props = {
  defaultProperty?: string;
};

export default function ContactForm({ defaultProperty = "" }: Props) {
  const [state, formAction, isPending] = useActionState(sendContact, initialContactState);
  const errors = state.errors ?? {};

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  };

  if (state.status === "success") {
    return (
      <div className={styles.success}>
        <p className={styles.label}>Request received</p>
        <h2 className={styles.successTitle}>Thank you, {state.name}.</h2>
        <p className={styles.successText}>
          Our team will contact you within 24 hours to arrange your private viewing.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <p className={styles.label}>Request a viewing</p>

      <div className={styles.grid}>
        <Field label="Full name" name="name" autoComplete="name" required error={errors.name} />
        <Field label="Email" name="email" type="email" autoComplete="email" required error={errors.email} />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
        <Field label="Preferred date" name="date" type="date" />
      </div>

      <label className={styles.field}>
        <span className={styles.fieldLabel}>Residence</span>
        <select name="property" defaultValue={defaultProperty} className={styles.input}>
          <option value="">General enquiry</option>
          {properties.map((property) => (
            <option key={property.slug} value={property.slug}>
              {property.name} · {property.location}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span className={styles.fieldLabel}>Message *</span>
        <textarea
          name="message"
          rows={4}
          aria-invalid={Boolean(errors.message)}
          className={styles.input}
        />
        {errors.message && <span className={styles.error}>{errors.message}</span>}
      </label>

      <label className={styles.consent}>
        <input type="checkbox" name="consent" />
        <span>I agree that Cala Mira may contact me about this enquiry.</span>
      </label>
      {errors.consent && <span className={styles.error}>{errors.consent}</span>}

      <button type="submit" className={styles.button} disabled={isPending}>
        {isPending ? "Sending…" : "Request viewing"}
      </button>
    </form>
  );
}
