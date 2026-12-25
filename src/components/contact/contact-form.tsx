"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { Layer } from "@/components/ui/asset";
import css from "./contact.module.css";
import { countries, draftUrl, fields, validate, type Errors, type Field, type Values } from "./draft";

const box =
  "w-full rounded-xl border border-line bg-white text-base/5 text-ink outline-none transition-colors duration-200 placeholder:text-sm/5 placeholder:text-muted lg:rounded-2xl lg:text-base/6 lg:placeholder:text-base/6";
const state =
  "hover:border-[#d5d8dc] focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/20 aria-invalid:border-[#c0362c] aria-invalid:focus-visible:ring-[#c0362c]/15";
const input = `${box} ${state} h-[46px] px-3 lg:h-[50px] lg:px-4`;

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
    // Same frame, metal shapes and type as the app download card (AppBanner)
    <section aria-labelledby="message-us" className="mx-auto w-full max-w-[1320px] px-5">
      <div data-reveal="" className="smooth-28 border border-line p-1 lg:smooth-48">
        <div className="smooth-24 relative isolate grid gap-8 overflow-hidden bg-surface p-2 pt-7 lg:smooth-44 lg:grid-cols-2 lg:gap-6 lg:p-6 xl:grid-cols-[5fr_7fr] xl:gap-10">
          <span aria-hidden className="absolute top-[-262px] right-[-300px] -z-10 flex h-[432px] w-[510px] scale-[.675] items-center justify-center lg:hidden">
            <Layer src="/home/banner/metal-1.webp" sizes="353px" className="h-[434.9px] w-[353.3px] -rotate-[76.21deg] skew-x-[2.01deg]" />
          </span>
          <span aria-hidden className="absolute bottom-[-215px] left-[-215px] xl:bottom-[-265px] xl:left-[-235px] -z-10 hidden h-[577.8px] w-[615.9px] items-center justify-center lg:flex">
            <Layer src="/home/banner/metal-2.webp" sizes="407px" className="h-[446.56px] w-[407.48px] -rotate-[34.2deg] skew-x-[4.45deg]" />
          </span>

          <div className="flex flex-col gap-2 px-2 lg:gap-3 lg:py-6 lg:pr-0 lg:pl-8">
            <h2 id="message-us" className="text-2xl/8 font-semibold tracking-[-0.035em] text-balance text-[#232323] lg:text-[40px]/[48px] lg:tracking-normal xl:text-5xl/[60px]">
              Tell us what you need
            </h2>
            <p className="text-base/6 text-muted lg:text-xl/7 xl:text-2xl/8">Leave your details and a few words, and our team will take it from there.</p>
          </div>
          <form ref={form} noValidate onSubmit={submit} onChange={change} className="smooth-20 flex flex-col gap-6 bg-white p-4 md:p-6 lg:smooth-28 lg:gap-8 xl:p-10">
            <div className="flex flex-col gap-4 lg:gap-5">
              <div className="flex gap-3">
                <Row id="name" label="First name" error={errors.name}>
                  <input {...props("name")} type="text" required autoComplete="given-name" placeholder="First name" className={input} />
                </Row>
                <Row id="surname" label="Last name" error={errors.surname}>
                  <input {...props("surname")} type="text" required autoComplete="family-name" placeholder="Last name" className={input} />
                </Row>
              </div>
              <div className="flex flex-col gap-4 md:flex-row md:gap-3 lg:max-xl:flex-col lg:max-xl:gap-5">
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
              </div>
              <Row id="message" label="Message" error={errors.message}>
                <textarea {...props("message")} required placeholder="Leave us a message..." className={`${box} ${state} h-[150px] resize-none px-3 py-3 lg:px-4`} />
              </Row>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col gap-2">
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
                <button
                  type="submit"
                  className="flex h-12 w-full shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand px-8 text-sm/5 font-medium text-surface transition-colors duration-200 hover:bg-[#43aeb7] md:w-auto"
                >
                  Send message
                </button>
              </div>
              <p role="status" className="text-sm/5 text-muted empty:hidden">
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
        </div>
      </div>
    </section>
  );
}
