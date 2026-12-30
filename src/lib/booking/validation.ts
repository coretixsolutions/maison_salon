import { z } from "zod";

/**
 * Form validation schemas (zod). User-facing messages are defined here in
 * plain language; raw library errors are never shown to visitors.
 */

export const customerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Enter your full name." })
    .max(80, { error: "Use 80 characters or fewer for your name." }),
  email: z
    .string()
    .trim()
    .min(1, { error: "Enter your email address." })
    .pipe(z.email({ error: "Enter a valid email address, like name@example.com." })),
  phone: z
    .string()
    .trim()
    .min(1, { error: "Enter your phone number." })
    .regex(/^[+\d][\d\s().-]{5,19}$/, {
      error: "Enter a valid phone number, for example +33 6 12 34 56 78.",
    }),
  notes: z
    .string()
    .trim()
    .max(500, { error: "Keep notes under 500 characters." })
    .optional(),
});

export type CustomerDetails = z.infer<typeof customerSchema>;
export type CustomerField = "name" | "email" | "phone" | "notes";
export type FieldErrors<T extends string> = Partial<Record<T, string>>;

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: FieldErrors<CustomerField> };

function firstMessage(issues: { path: PropertyKey[]; message: string }[]) {
  return issues[0]?.message ?? "Check this field.";
}

/** Validate customer details. Returns friendly per-field messages. */
export function validateCustomer(input: {
  name: string;
  email: string;
  phone: string;
  notes?: string;
}): ValidationResult<CustomerDetails> {
  const parsed = customerSchema.safeParse(input);
  if (parsed.success) return { ok: true, value: parsed.data };
  const errors: FieldErrors<CustomerField> = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as CustomerField | undefined;
    if (field && !errors[field]) errors[field] = issue.message || "Check this field.";
  }
  return { ok: false, errors };
}

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Enter your name." })
    .max(80, { error: "Use 80 characters or fewer for your name." }),
  email: z
    .string()
    .trim()
    .min(1, { error: "Enter your email address." })
    .pipe(z.email({ error: "Enter a valid email address, like name@example.com." })),
  subject: z
    .string()
    .trim()
    .min(2, { error: "Choose a subject." })
    .max(100, { error: "Use 100 characters or fewer." }),
  message: z
    .string()
    .trim()
    .min(10, { error: "Tell us a little more (at least 10 characters)." })
    .max(1000, { error: "Keep the message under 1000 characters." }),
});

export type ContactField = "name" | "email" | "subject" | "message";

export function validateContact(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}):
  | { ok: true; value: z.infer<typeof contactSchema> }
  | { ok: false; errors: FieldErrors<ContactField> } {
  const parsed = contactSchema.safeParse(input);
  if (parsed.success) return { ok: true, value: parsed.data };
  const errors: FieldErrors<ContactField> = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as ContactField | undefined;
    if (field && !errors[field]) errors[field] = issue.message || "Check this field.";
  }
  return { ok: false, errors };
}

export { firstMessage };
