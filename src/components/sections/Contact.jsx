"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Sparkles } from "lucide-react";

import { Eyebrow } from "@/components/brand/Eyebrow";
import { contact, contactRefresh, links } from "@/content/copy";
import { contactSchema } from "@/lib/contact-schema";
import { openLexa } from "@/lib/lexa";

const field =
  "mt-2 w-full rounded-md border border-border-strong bg-background px-4 py-3 text-sm text-content placeholder:text-content-secondary outline-none transition-colors focus:border-accent";

/**
 * Contact (2026 refresh). The "System Manifest" code block is gone. In its place:
 * availability and every direct route on the left, and a "Start a project" form
 * on the right with chips for what the visitor needs. The chips are added to the
 * top of the message, so the API and its validation stay as they were.
 */
export function Contact({ content }) {
  const [status, setStatus] = useState("idle");
  const [needs, setNeeds] = useState([]);

  const directEmail = content?.contactEmail || contact.direct.email;
  const directPhone = content?.contactPhone || contact.direct.phone;
  const submitLabel = content?.contactSubmitLabel || contact.submit;
  const successMsg = content?.contactSuccessMessage || contact.success;
  const failureMsg = content?.contactFailureMessage || contact.failure;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(contactSchema), mode: "onBlur" });

  const toggleNeed = (need) =>
    setNeeds((current) => (current.includes(need) ? current.filter((n) => n !== need) : [...current, need]));

  const onSubmit = async (values) => {
    setStatus("idle");
    const message = needs.length ? `Needs: ${needs.join(", ")}\n\n${values.message}` : values.message;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, message }),
      });
      if (!response.ok) throw new Error(`Contact endpoint returned ${response.status}`);
      setStatus("sent");
      setNeeds([]);
      reset();
    } catch (error) {
      console.error("Contact submission failed", error);
      setStatus("failed");
    }
  };

  const routes = [
    { label: "WhatsApp", value: directPhone, href: links.whatsapp, external: true },
    { label: "Email", value: directEmail, href: `mailto:${directEmail}` },
  ];

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-content items-start gap-12 px-6 md:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <Eyebrow>{contactRefresh.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-balance font-heading text-4xl font-semibold tracking-[-0.015em] text-content lg:text-5xl">
            {contactRefresh.heading}
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-content-secondary">{contactRefresh.body}</p>

          <ul className="mt-10 divide-y divide-border overflow-hidden rounded-lg bg-surface">
            <li className="flex items-center gap-4 px-5 py-4">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span className="flex flex-col">
                <span className="font-semibold text-content">{contactRefresh.availability.title}</span>
                <span className="text-sm text-content-secondary">{contactRefresh.availability.detail}</span>
              </span>
            </li>
            {routes.map((route) => (
              <li key={route.label}>
                <a
                  href={route.href}
                  target={route.external ? "_blank" : undefined}
                  rel={route.external ? "noreferrer" : undefined}
                  suppressHydrationWarning
                  className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-raised"
                >
                  <span className="flex flex-col">
                    <span className="text-sm text-content-secondary">{route.label}</span>
                    <span className="font-semibold text-content">{route.value}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={openLexa}
                className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-raised"
              >
                <span className="flex flex-col">
                  <span className="text-sm text-content-secondary">{contactRefresh.lexa.label}</span>
                  <span className="font-semibold text-content">{contactRefresh.lexa.value}</span>
                </span>
                <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
              </button>
            </li>
          </ul>
          <p className="mt-6 text-sm text-content-secondary">{contactRefresh.location}</p>
        </div>

        <div className="rounded-xl bg-surface p-6 sm:p-8">
          <h3 className="font-heading text-2xl font-semibold text-content">{contactRefresh.formHeading}</h3>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 flex flex-col gap-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-content">
                  {contact.fields.name}
                </label>
                <input id="name" type="text" placeholder="Your name" autoComplete="name" {...register("name")} className={field} />
                {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-content">
                  {contact.fields.email}
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  {...register("email")}
                  className={field}
                />
                {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p>}
              </div>
            </div>

            <fieldset>
              <legend className="text-sm font-medium text-content">{contactRefresh.needsLabel}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {contactRefresh.needs.map((need) => {
                  const on = needs.includes(need);
                  return (
                    <button
                      key={need}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleNeed(need)}
                      className={`rounded-full border px-4 py-2 text-sm transition-colors duration-fast ${
                        on
                          ? "border-forest bg-forest text-[color:var(--on-forest)]"
                          : "border-border-strong text-content-secondary hover:border-accent hover:text-content"
                      }`}
                    >
                      {need}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label htmlFor="message" className="text-sm font-medium text-content">
                Tell me about it
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Your business, the idea, and any deadline"
                {...register("message")}
                className={field}
              />
              {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message.message}</p>}
            </div>

            <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full py-4 text-base disabled:opacity-50">
              {isSubmitting ? "Sending..." : submitLabel}
            </button>
            <p aria-live="polite" className="text-sm">
              {status === "sent" ? <span className="text-accent">{successMsg}</span> : null}
              {status === "failed" ? <span className="text-red-400">{failureMsg}</span> : null}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
