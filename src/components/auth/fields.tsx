"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import styles from "./auth.module.css";

const input =
  "h-12 w-full rounded-2xl border border-line bg-white px-4 text-base/6 text-ink outline-none transition-colors duration-200 placeholder:text-muted hover:border-[#d5d8dc] focus-visible:border-brand focus-visible:outline-none! focus-visible:ring-3 focus-visible:ring-brand/20 aria-invalid:border-[#c0362c] aria-invalid:focus-visible:ring-[#c0362c]/15";

type FieldProps = ComponentProps<"input"> & { name: string; label: string; error?: string; aside?: ReactNode };

export function TextField({ label, error, aside, children, className = "", ...props }: FieldProps) {
  const id = `auth-${props.name}`;
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm/5 font-medium">
          {label}
        </label>
        {aside}
      </div>
      <div className="relative">
        <input
          {...props}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${input} ${className}`}
        />
        {children}
      </div>
      {error && (
        <p id={`${id}-error`} className={`${styles.message} text-xs/4 text-[#c0362c]`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function PasswordField(props: FieldProps) {
  const [shown, setShown] = useState(false);
  return (
    <TextField {...props} type={shown ? "text" : "password"} className="pr-12">
      <button
        type="button"
        aria-label={shown ? "Hide password" : "Show password"}
        onClick={() => setShown(!shown)}
        className="absolute top-1 right-1 grid size-10 place-items-center rounded-xl text-subtle transition-colors duration-200 hover:text-ink"
      >
        <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1.8 10S4.7 4.4 10 4.4 18.2 10 18.2 10 15.3 15.6 10 15.6 1.8 10 1.8 10Z" />
          <circle cx="10" cy="10" r="2.4" />
          <path d="m3.5 16.5 13-13" pathLength={1} strokeDasharray="1" strokeDashoffset={shown ? 1 : 0} opacity={shown ? 0 : 1} className="transition-all duration-300" />
        </svg>
      </button>
    </TextField>
  );
}

export function SubmitButton({ children }: { children: ReactNode }) {
  return (
    <button
      type="submit"
      className="flex h-12 w-full items-center justify-center rounded-full bg-brand px-6 text-base/6 font-medium text-white transition duration-200 hover:bg-[#43aeb7] active:scale-[0.99]"
    >
      {children}
    </button>
  );
}

/** The forms check their fields but send nothing yet: connect them to Payriff's API in place of this. */
export function NotConnected({ href }: { href: string }) {
  return (
    <p role="status" className={`${styles.message} rounded-2xl bg-surface p-4 text-sm/5 text-muted`}>
      The new design isn’t connected to accounts yet, and nothing was sent.{" "}
      <a href={href} className="text-ink underline underline-offset-2 transition-colors hover:text-brand">
        Continue on the current dashboard
      </a>
    </p>
  );
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
