"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { mailto } from "@/data/contact";

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", required: true },
  {
    name: "company",
    label: "Company",
    type: "text",
    autoComplete: "organization",
    required: false,
  },
  { name: "phone", label: "Contact number", type: "tel", autoComplete: "tel", required: true },
  {
    name: "location",
    label: "Project location",
    type: "text",
    autoComplete: "off",
    required: false,
  },
] as const;

const needs = [
  "Heavy equipment rental",
  "Light equipment rental",
  "Construction materials",
  "Aggregates",
  "Other",
];

/**
 * No backend: the form composes a pre-filled email in the visitor's mail app.
 * Swap `onSubmit` for an API call later if an email service is added.
 */
export function InquiryForm() {
  const [opened, setOpened] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const need = get("need");
    const body = [
      "Hello Rock Gold Trading,",
      "",
      `Inquiry: ${need}`,
      "",
      get("message"),
      "",
      `Name: ${get("name")}`,
      `Company: ${get("company")}`,
      `Contact number: ${get("phone")}`,
      `Project location: ${get("location")}`,
    ].join("\n");
    window.location.href = mailto(`Website inquiry: ${need}`, body);
    setOpened(true);
  };

  const inputClass =
    "border-line-strong bg-white focus:border-brand mt-2 block w-full border px-4 py-3 text-base text-ink outline-none transition-colors";

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      {fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={`inq-${f.name}`} className="label-mono text-muted">
            {f.label}
            {f.required ? <span className="text-brand"> *</span> : null}
          </label>
          <input
            id={`inq-${f.name}`}
            name={f.name}
            type={f.type}
            autoComplete={f.autoComplete}
            required={f.required}
            className={inputClass}
          />
        </div>
      ))}
      <div className="sm:col-span-2">
        <label htmlFor="inq-need" className="label-mono text-muted">
          I’m interested in <span className="text-brand">*</span>
        </label>
        <select id="inq-need" name="need" required defaultValue={needs[0]} className={inputClass}>
          {needs.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="inq-message" className="label-mono text-muted">
          Details <span className="text-brand">*</span>
        </label>
        <textarea
          id="inq-message"
          name="message"
          rows={5}
          required
          placeholder="Equipment or materials needed, quantities, rental period or delivery date…"
          className={inputClass}
        />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted text-sm">Opens your email app with your inquiry ready to send.</p>
        <button
          type="submit"
          className="label-mono bg-brand text-paper hover:bg-brand-dark inline-flex min-h-12 items-center justify-center gap-2.5 px-6 transition-colors"
        >
          Compose inquiry email
          <Send aria-hidden className="size-4" />
        </button>
      </div>
      <p role="status" className="text-muted text-sm sm:col-span-2">
        {opened
          ? "If your email app didn’t open, email us directly at sales@rockgoldtrading.net."
          : ""}
      </p>
    </form>
  );
}
