export const countries = [
  { code: "AZ", name: "Azerbaijan", dial: "+994", example: "+994 (55) 000-00-00" },
  { code: "SA", name: "Saudi Arabia", dial: "+966" },
  { code: "QA", name: "Qatar", dial: "+974" },
  { code: "AE", name: "UAE", dial: "+971" },
  { code: "OM", name: "Oman", dial: "+968" },
  { code: "PK", name: "Pakistan", dial: "+92" },
];

export const fields = ["name", "surname", "email", "phone", "message", "consent"] as const;
export type Field = (typeof fields)[number];
export type Values = Record<Field, string>;
export type Errors = Partial<Record<Field, string>>;

export function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.surname.trim()) errors.surname = "Enter your last name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter an email address like you@company.com.";
  const digits = values.phone.replace(/\D/g, "").length;
  if (values.phone.trim() && (/[^\d\s()+.-]/.test(values.phone) || digits < 7 || digits > 15))
    errors.phone = "Enter a valid phone number, or leave it empty.";
  if (!values.message.trim()) errors.message = "Write your message.";
  if (!values.consent) errors.consent = "Agree to the privacy policy to continue.";
  return errors;
}

/** An email draft for the visitor's own mail app. Nothing leaves the page until they send it there. */
export function draftUrl(values: Values, dial: string) {
  const phone = values.phone.trim();
  const body = [
    values.message.trim(),
    "",
    `${values.name.trim()} ${values.surname.trim()}`,
    values.email.trim(),
    phone && (phone.startsWith("+") ? phone : `${dial} ${phone.replace(/^0/, "")}`),
  ];
  if (!phone) body.pop();
  return `mailto:info@payriff.com?subject=${encodeURIComponent("Message from payriff.com")}&body=${encodeURIComponent(body.join("\r\n"))}`;
}
