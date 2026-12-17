"use client";

import { useState, type FormEvent } from "react";
import { EnquiryModel, type Enquiry, type EnquiryErrors } from "@/models/enquiry.model";
import { site } from "@/models/site.model";
import { buttonClass } from "./Button";

type Status = "editing" | "sending" | "sent" | "email-opened" | "failed";

function mailto({ name, email, phone, message }: Enquiry) {
  const body = [message, "", name, email, phone].filter((line, index) => line || index === 1).join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(`Question from ${name}`)}&body=${encodeURIComponent(body)}`;
}

/** Sends through the API when delivery is set up; otherwise opens the visitor's email app. */
export function EnquiryForm({ canDeliver, startingMessage }: { canDeliver: boolean; startingMessage: string }) {
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("editing");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const { enquiry, errors: found } = EnquiryModel.validate(Object.fromEntries(new FormData(form)));
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      (form.elements.namedItem(firstError) as HTMLElement | null)?.focus();
      return;
    }
    if (!canDeliver) {
      window.location.href = mailto(enquiry);
      setStatus("email-opened");
      return;
    }
    setStatus("sending");
    const response = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...enquiry, consent: true }),
    }).catch(() => null);
    if (response?.ok) {
      form.reset();
      setStatus("sent");
    } else setStatus("failed");
  }

  const describe = (name: keyof EnquiryErrors) => ({
    name,
    id: name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: keyof EnquiryErrors) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1 text-base text-blue-deep">
        {errors[name]}
      </p>
    );

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <div>
        <label htmlFor="name" className="text-[0.9375rem] font-semibold">Name</label>
        <input {...describe("name")} autoComplete="name" className="field mt-1" />
        {error("name")}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 md:max-lg:grid-cols-1">
        <div>
          <label htmlFor="email" className="text-[0.9375rem] font-semibold">Email</label>
          <input {...describe("email")} type="email" autoComplete="email" className="field mt-1" />
          {error("email")}
        </div>
        <div>
          <label htmlFor="phone" className="text-[0.9375rem] font-semibold">Phone (optional)</label>
          <input {...describe("phone")} type="tel" autoComplete="tel" className="field mt-1" />
          {error("phone")}
        </div>
      </div>
      <div>
        <label htmlFor="message" className="text-[0.9375rem] font-semibold">Your question</label>
        <textarea {...describe("message")} rows={5} defaultValue={startingMessage} className="field mt-1" />
        {error("message")}
      </div>
      <div>
        <label className="flex items-start gap-3">
          <input {...describe("consent")} type="checkbox" value="yes" className="mt-1 size-5 shrink-0 accent-blue" />
          <span className="text-[0.9375rem] leading-snug">I agree that the academy can collect and store the details I send.</span>
        </label>
        {error("consent")}
      </div>
      <div className="grid gap-3">
        <button type="submit" disabled={status === "sending"} className={`${buttonClass()} w-full disabled:opacity-60`}>
          {canDeliver ? (status === "sending" ? "Sending" : "Send message") : "Write this in my email app"}
        </button>
        <p role="status" className="text-base">
          {status === "sent" && "Message sent. The academy will reply by email."}
          {status === "email-opened" && `If your email app did not open, write to ${site.email}.`}
          {status === "failed" && `The message was not sent. Try again, or write to ${site.email}.`}
        </p>
      </div>
    </form>
  );
}
