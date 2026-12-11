"use server";

import type { ContactState } from "./types";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContact(
  _previous: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const consent = formData.get("consent") === "on";

  const errors: ContactState["errors"] = {};

  if (name.length < 2) errors.name = "Please enter your name.";
  if (!emailPattern.test(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  if (!consent) errors.consent = "Please confirm that we may contact you.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors };
  }

  await new Promise((resolve) => setTimeout(resolve, 800));

  return { status: "success", name };
}
