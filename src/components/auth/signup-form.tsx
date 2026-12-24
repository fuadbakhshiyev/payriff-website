"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { auth } from "@/lib/site";
import styles from "./auth.module.css";
import { isEmail, NotConnected, PasswordField, SubmitButton, TextField } from "./fields";

type Field = "name" | "email" | "phone" | "password" | "confirm";
type Values = Record<Field, string>;

/** The password rules of the current dashboard. */
const rules = [
  { label: "8 characters", test: /.{8,}/ },
  { label: "Uppercase letter", test: /[A-Z]/ },
  { label: "Lowercase letter", test: /[a-z]/ },
  { label: "Number", test: /\d/ },
  { label: "Symbol !@#$%^&+=", test: /[!@#$%^&+=]/ },
];

const steps: { title: string; text: string; fields: Field[] }[] = [
  { title: "Create your account", text: "Start with the details of the company director.", fields: ["name", "email", "phone"] },
  { title: "Choose a password", text: "It protects your payments, so make it a strong one.", fields: ["password", "confirm"] },
];

const check: Record<Field, (values: Values) => string | false> = {
  name: ({ name }) => name.trim().split(/\s+/).length < 2 && "Enter the first and last name.",
  email: ({ email }) => !isEmail(email) && "Enter a valid email address.",
  phone: ({ phone }) => phone.replace(/\D/g, "").length < 9 && "Enter a valid phone number.",
  password: ({ password }) => !rules.every(({ test }) => test.test(password)) && "The password doesn’t meet every rule yet.",
  confirm: ({ password, confirm }) => (!confirm || confirm !== password) && "The passwords don’t match.",
};

export function SignupForm() {
  const [values, setValues] = useState<Values>({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const moved = useRef(false);

  // After a change of step the cursor waits in its first field; not on arrival
  useEffect(() => {
    if (moved.current) form.current?.querySelector<HTMLInputElement>("input:not([hidden])")?.focus();
  }, [step]);

  const go = (next: number) => {
    moved.current = true;
    setErrors({});
    setDone(false);
    setStep(next);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found: typeof errors = {};
    for (const field of steps[step].fields) found[field] = check[field](values) || undefined;
    setErrors(found);
    const first = steps[step].fields.find((field) => found[field]);
    if (first) form.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
    else if (step === 0) go(1);
    else setDone(true);
  };

  const props = (name: Field) => ({
    name,
    value: values[name],
    required: true,
    error: errors[name],
    onChange: (event: { target: { value: string } }) => {
      setValues({ ...values, [name]: event.target.value });
      setErrors({ ...errors, [name]: undefined });
      setDone(false);
    },
  });

  return (
    <div className={`${styles.rise} flex flex-col gap-8`}>
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          {steps.map(({ title }, index) => (
            <span key={title} className="h-1 grow overflow-hidden rounded-full bg-line">
              <span className={`block h-full origin-left rounded-full bg-brand transition-transform duration-500 ease-out ${index <= step ? "" : "scale-x-0"}`} />
            </span>
          ))}
          <span className="text-sm/5 text-muted tabular-nums">
            <span className="sr-only">Step </span>
            {step + 1} / {steps.length}
          </span>
        </div>
        <div key={step} className={`${styles.rise} flex flex-col gap-2`}>
          <h1 className="text-[32px]/10 font-medium lg:text-[40px]/[48px]">{steps[step].title}</h1>
          <p className="text-base/6 text-muted">{steps[step].text}</p>
        </div>
      </div>

      <form ref={form} method="post" noValidate onSubmit={submit}>
        <div key={step} className={`${styles.rise} flex flex-col gap-5`}>
          {step === 0 ? (
            <>
              <TextField label="Full name" autoComplete="name" placeholder="Name Surname" {...props("name")} />
              <TextField label="Email" type="email" autoComplete="email" placeholder="you@company.com" {...props("email")} />
              <TextField label="Phone number" type="tel" autoComplete="tel" placeholder="+994 50 123 45 67" {...props("phone")} />
            </>
          ) : (
            <>
              {/* Lets password managers save the login together with the password */}
              <input type="email" name="username" autoComplete="username" value={values.email} readOnly hidden />
              <PasswordField label="Password" autoComplete="new-password" placeholder="Create a password" {...props("password")} />
              <ul aria-label="Password rules" className="-mt-1 flex flex-wrap gap-1.5">
                {rules.map(({ label, test }) => {
                  const met = test.test(values.password);
                  return (
                    <li
                      key={label}
                      className={`flex items-center gap-1.5 rounded-full py-1 pr-2.5 pl-1.5 text-xs/4 transition-colors duration-300 ${met ? "bg-brand/12 text-[#1f7a83]" : "bg-surface text-muted"}`}
                    >
                      <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m3.8 7.2 2.2 2.2 4.2-4.6" pathLength={1} strokeDasharray="1" strokeDashoffset={met ? 0 : 1} opacity={met ? 1 : 0} className="transition-all duration-300" />
                        <circle cx="7" cy="7" r="2" fill="currentColor" stroke="none" opacity={met ? 0 : 0.5} className="transition-opacity duration-300" />
                      </svg>
                      {label}
                      <span className="sr-only">{met ? ", done" : ", missing"}</span>
                    </li>
                  );
                })}
              </ul>
              <PasswordField label="Confirm password" autoComplete="new-password" placeholder="Repeat the password" {...props("confirm")} />
            </>
          )}
          <div className="mt-3 flex flex-col gap-4">
            <div className="flex gap-3">
              {step === 1 && (
                <button
                  type="button"
                  onClick={() => go(0)}
                  className="h-12 shrink-0 rounded-full border border-line px-6 text-base/6 font-medium transition-colors duration-200 hover:bg-surface"
                >
                  Back
                </button>
              )}
              <SubmitButton>{step === 0 ? "Continue" : "Create account"}</SubmitButton>
            </div>
            {done && <NotConnected href={auth.currentSignup} />}
          </div>
        </div>
      </form>

      <p className="text-center text-sm/5 text-muted">
        Already have an account?{" "}
        <Link href={auth.login} className="font-medium text-ink underline underline-offset-2 transition-colors hover:text-brand">
          Log in
        </Link>
      </p>
    </div>
  );
}
