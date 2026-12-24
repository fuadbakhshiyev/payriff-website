"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { auth } from "@/lib/site";
import styles from "./auth.module.css";
import { isEmail, NotConnected, PasswordField, SubmitButton, TextField } from "./fields";

type Errors = { email?: string; password?: string };

export function LoginForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found: Errors = {};
    if (!isEmail(String(data.get("email")))) found.email = "Enter a valid email address.";
    if (!data.get("password")) found.password = "Enter your password.";
    setErrors(found);
    const first = Object.keys(found)[0];
    setDone(!first);
    if (first) form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
  };

  return (
    <div className={`${styles.rise} flex flex-col gap-8`}>
      <div className="flex flex-col gap-2">
        <h1 className="text-[32px]/10 font-medium lg:text-[40px]/[48px]">Welcome back</h1>
        <p className="text-base/6 text-muted">Log in to your Payriff dashboard.</p>
      </div>

      <form
        method="post"
        noValidate
        onSubmit={submit}
        onChange={(event) => {
          const { name } = event.target as unknown as HTMLInputElement;
          setErrors((old) => ({ ...old, [name]: undefined }));
          setDone(false);
        }}
        className="flex flex-col gap-5"
      >
        <TextField label="Email" name="email" type="email" required autoComplete="username" placeholder="you@company.com" error={errors.email} />
        <PasswordField
          label="Password"
          name="password"
          required
          autoComplete="current-password"
          placeholder="Your password"
          error={errors.password}
          aside={
            <a href={auth.currentLogin} className="text-sm/5 text-muted transition-colors duration-200 hover:text-ink">
              Forgot password?
            </a>
          }
        />
        <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm/5">
          <span className="relative size-5">
            <input
              type="checkbox"
              name="remember"
              className="peer block size-5 cursor-pointer appearance-none rounded-md border border-line bg-white transition-colors duration-200 checked:border-brand checked:bg-brand hover:border-brand"
            />
            <svg aria-hidden viewBox="0 0 20 20" className="pointer-events-none absolute inset-0 scale-75 opacity-0 transition duration-200 ease-out peer-checked:scale-100 peer-checked:opacity-100">
              <path d="m5.5 10.2 3 3 6-6.2" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          Remember me
        </label>
        <div className="mt-3 flex flex-col gap-4">
          <SubmitButton>Log in</SubmitButton>
          {done && <NotConnected href={auth.currentLogin} />}
        </div>
      </form>

      <p className="text-center text-sm/5 text-muted">
        New to Payriff?{" "}
        <Link href={auth.signup} className="font-medium text-ink underline underline-offset-2 transition-colors hover:text-brand">
          Create an account
        </Link>
      </p>
    </div>
  );
}
