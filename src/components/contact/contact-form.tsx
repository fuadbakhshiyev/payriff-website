"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import css from "./contact.module.css";
import { countries, draftUrl, fields, validate, type Errors, type Field, type Values } from "./draft";

const box =
  "w-full rounded-xl border border-line bg-white text-base/5 text-ink outline-none transition-colors duration-200 placeholder:text-sm/5 placeholder:text-muted lg:rounded-2xl lg:text-base/6 lg:placeholder:text-base/6";
const state =
  "hover:border-[#d5d8dc] focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/20 aria-invalid:border-[#c0362c] aria-invalid:focus-visible:ring-[#c0362c]/15";
const input = `${box} ${state} h-[42px] px-3 lg:h-[50px] lg:px-4`;

function Row({ id, label, error, children }: { id: Field; label: string; error?: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <label htmlFor={`contact-${id}`} className="self-start text-sm/5 font-medium">
        {label}
      </label>
      {children}
      <FieldError id={id} error={error} />
    </div>
  );
}

function FieldError({ id, error }: { id: Field; error?: string }) {
  return error ? (
    <p id={`contact-${id}-error`} className={`${css.error} text-xs/4 text-[#c0362c]`}>
      {error}
    </p>
  ) : null;
}

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [country, setCountry] = useState(countries[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [checked, setChecked] = useState(false);
  const [draft, setDraft] = useState("");

  const read = () => {
    const data = new FormData(form.current!);
    return Object.fromEntries(fields.map((field) => [field, String(data.get(field) ?? "")])) as Values;
  };

  const props = (id: Field) => ({
    id: `contact-${id}`,
    name: id,
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `contact-${id}-error` : undefined,
  });

  // Once a check has failed, each message goes away as soon as its field is right.
  const change = (event: ChangeEvent<HTMLFormElement>) => {
    setDraft("");
    const id = event.target.name as Field;
    if (checked && fields.includes(id)) setErrors((old) => ({ ...old, [id]: validate(read())[id] }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = read();
    const found = validate(values);
    setErrors(found);
    setChecked(true);
    const first = fields.find((field) => found[field]);
    if (first) {
      setDraft("");
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    const url = draftUrl(values, country.dial);
    setDraft(url);
    window.location.href = url;
  };

  return (
    <section aria-labelledby="contact-form-title" className="mx-auto flex w-full max-w-[520px] flex-col gap-8 px-5">
      <div data-reveal="" className="flex flex-col items-center gap-2 text-center lg:gap-4">
        <h2 id="contact-form-title" className="text-lg/6 font-medium lg:text-[32px]/10">
          Message us
        </h2>
        <p className="text-sm/5 text-muted lg:text-lg/6">We&apos;ll get back to you within 24 hours.</p>
      </div>

      <form ref={form} noValidate onSubmit={submit} onChange={change} data-reveal="" className="flex flex-col gap-8">
        <div className="flex flex-col gap-4 lg:gap-5">
          <div className="flex gap-3">
            <Row id="name" label="Full name" error={errors.name}>
              <input {...props("name")} type="text" required autoComplete="given-name" placeholder="Name Surname" className={input} />
            </Row>
            <Row id="surname" label="Last name" error={errors.surname}>
              <input {...props("surname")} type="text" required autoComplete="family-name" placeholder="Last name" className={input} />
            </Row>
          </div>
          <Row id="email" label="Email" error={errors.email}>
            <input {...props("email")} type="email" required autoComplete="email" placeholder="you@company.com" className={input} />
          </Row>
          <Row id="phone" label="Phone number" error={errors.phone}>
            <div
              className={`${box} flex h-[46px] items-center gap-2.5 px-3 hover:border-[#d5d8dc] has-[input:focus-visible]:border-brand has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-brand/20 has-[[aria-invalid]]:border-[#c0362c] lg:h-[50px] lg:px-4`}
            >
              <span className="relative flex shrink-0 items-center gap-2 rounded-md text-sm/5 has-[select:focus-visible]:outline-2 has-[select:focus-visible]:outline-offset-4 has-[select:focus-visible]:outline-brand lg:text-base/6">
                <span aria-hidden>{country.code}</span>
                <Image src="/contact/chevron.svg" alt="" width={16} height={16} />
                <select
                  aria-label="Country code"
                  autoComplete="tel-country-code"
                  value={country.code}
                  onChange={({ target }) => setCountry(countries.find(({ code }) => code === target.value) ?? countries[0])}
                  className="absolute -inset-2 cursor-pointer text-base opacity-0"
                >
                  {countries.map(({ code, name, dial }) => (
                    <option key={code} value={code}>
                      {name} ({dial})
                    </option>
                  ))}
                </select>
              </span>
              <span aria-hidden className="h-6 w-px shrink-0 bg-line" />
              <input
                {...props("phone")}
                type="tel"
                autoComplete="tel"
                placeholder={country.example ?? country.dial}
                className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-sm/5 placeholder:text-muted lg:placeholder:text-base/6"
              />
            </div>
          </Row>
          <Row id="message" label="Message" error={errors.message}>
            <textarea {...props("message")} required placeholder="Leave us a message..." className={`${box} ${state} h-[150px] resize-none px-3 py-3 lg:px-4`} />
          </Row>
          <div className="flex flex-col gap-2 max-lg:-mt-1">
            <div className="flex items-center gap-2.5 text-sm/5 text-muted">
              <span className="relative size-5 shrink-0">
                <input
                  {...props("consent")}
                  type="checkbox"
                  value="yes"
                  required
                  className="peer block size-5 cursor-pointer appearance-none rounded-md border border-line bg-white transition-colors duration-200 checked:border-brand checked:bg-brand hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-invalid:border-[#c0362c]"
                />
                <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute inset-0 scale-75 opacity-0 transition duration-200 ease-out peer-checked:scale-100 peer-checked:opacity-100">
                  <path d="m5.5 10.2 3 3 6-6.2" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <p>
                <label htmlFor="contact-consent" className="cursor-pointer">
                  You agree to our friendly{" "}
                </label>
                <Link href="/privacy" className="text-ink underline underline-offset-2 transition-colors hover:text-brand">
                  privacy policy
                </Link>
                .
              </p>
            </div>
            <FieldError id="consent" error={errors.consent} />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button
            type="submit"
            className="flex h-10 w-full cursor-pointer items-center justify-center rounded-full bg-brand px-6 text-sm/5 font-medium text-surface transition-colors duration-200 hover:bg-[#43aeb7] lg:h-12"
          >
            Send message
          </button>
          <p role="status" className="text-center text-sm/5 text-muted empty:hidden">
            {draft && (
              <>
                Your message is ready in your email app and has not been sent yet. Press Send there to finish. If the app didn&apos;t open,{" "}
                <a href={draft} className="text-ink underline underline-offset-2">
                  open the draft
                </a>
                .
              </>
            )}
          </p>
        </div>
      </form>
    </section>
  );
}
