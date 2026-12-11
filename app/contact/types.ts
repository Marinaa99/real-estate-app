export type ContactField = "name" | "email" | "message" | "consent";

export type ContactState = {
  status: "idle" | "success" | "error";
  errors?: Partial<Record<ContactField, string>>;
  name?: string;
};

export const initialContactState: ContactState = { status: "idle" };
