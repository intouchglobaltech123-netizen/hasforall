"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AccountModel, type AccountErrors, type AccountFields } from "@/models/account.model";
import { buttonClass } from "./Button";

const label = "text-[0.9375rem] font-semibold";

/** The fields of the log in and sign up pages. Both end on the account page. */
export function AccountForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const isNew = mode === "signup";
  const [errors, setErrors] = useState<AccountErrors>({});
  const [busy, setBusy] = useState(false);
  const [visible, setVisible] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const input = Object.fromEntries(new FormData(form));
    setBusy(true);
    const found = await (isNew ? AccountModel.signUp(input) : AccountModel.logIn(input));
    setBusy(false);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) (form.elements.namedItem(firstError) as HTMLElement | null)?.focus();
    else router.push("/account");
  }

  const describe = (name: AccountFields) => ({
    name,
    id: name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : name === "password" && isNew ? "password-hint" : undefined,
  });
  const error = (name: AccountFields) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1 text-left text-base text-red">
        {errors[name]}
      </p>
    );

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      {isNew && (
        <div>
          <label htmlFor="name" className={label}>Name</label>
          <input {...describe("name")} autoComplete="name" className="field mt-1" />
          {error("name")}
        </div>
      )}
      <div>
        <label htmlFor="email" className={label}>Email</label>
        <input {...describe("email")} type="email" autoComplete="email" className="field mt-1" />
        {error("email")}
      </div>
      <div>
        <label htmlFor="password" className={label}>Password</label>
        <div className="relative mt-1">
          <input {...describe("password")} type={visible ? "text" : "password"} autoComplete={isNew ? "new-password" : "current-password"} className="field pr-20!" />
          <button type="button" aria-pressed={visible} onClick={() => setVisible(!visible)} className="absolute inset-y-1 right-1 rounded-full px-4 text-[0.9375rem] font-semibold text-blue hover:bg-sky">
            {visible ? "Hide" : "Show"}
          </button>
        </div>
        {error("password") || (isNew && (
          <p id="password-hint" className="mt-1 text-left text-[0.9375rem] text-ink-soft">
            At least 8 characters.
          </p>
        ))}
      </div>
      <button type="submit" disabled={busy} className={`${buttonClass()} mt-1 w-full disabled:opacity-60`}>
        {busy ? "One moment" : isNew ? "Sign up" : "Log in"}
      </button>
    </form>
  );
}
