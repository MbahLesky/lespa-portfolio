"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Star } from "lucide-react";

import { feedbackSchema } from "@/lib/feedback-schema";

const field =
  "mt-2 w-full rounded-md border border-border-strong bg-background px-4 py-3 text-sm text-content placeholder:text-content-secondary outline-none transition-colors focus:border-accent";

/** Stars, a comment, and a way to get a reply. Only the stars are required. */
export function FeedbackForm({ app, appName }) {
  const [status, setStatus] = useState("idle");
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(feedbackSchema),
    defaultValues: { app, comment: "", name: "", contact: "", isPrivate: false },
  });

  const onSubmit = async (values, event) => {
    setStatus("idle");
    const website = new FormData(event.target).get("website");
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website }),
      });
      if (!response.ok) throw new Error(`Feedback endpoint returned ${response.status}`);
      setStatus("sent");
    } catch (error) {
      console.error("Feedback submission failed", error);
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <p role="status" className="mt-6 text-content">
        Thank you. Your feedback on {appName} has been sent to Lespa.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 flex flex-col gap-6">
      <Controller
        name="rating"
        control={control}
        render={({ field: rating }) => (
          <fieldset aria-describedby={errors.rating ? "rating-error" : undefined}>
            <legend className="text-sm font-medium text-content">Your rating</legend>
            <div className="-ml-2 mt-1 flex">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className="cursor-pointer rounded-md p-2 text-project has-[:focus-visible]:outline has-[:focus-visible]:outline-2">
                  <input
                    ref={n === 1 ? rating.ref : undefined}
                    type="radio"
                    name="rating"
                    value={n}
                    checked={rating.value === n}
                    onChange={() => rating.onChange(n)}
                    className="sr-only"
                  />
                  <span className="sr-only">{n === 1 ? "1 star" : `${n} stars`}</span>
                  <Star className="h-8 w-8" fill={n <= (rating.value ?? 0) ? "currentColor" : "none"} aria-hidden="true" />
                </label>
              ))}
            </div>
            {errors.rating && (
              <p id="rating-error" role="alert" className="mt-1.5 text-xs text-red-400">
                {errors.rating.message}
              </p>
            )}
          </fieldset>
        )}
      />

      <Field id="feedback-comment" label="Your feedback (optional)" error={errors.comment}>
        <textarea
          id="feedback-comment"
          rows={4}
          placeholder="What works, what doesn't, what you'd like to see"
          {...register("comment")}
          className={field}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="feedback-name" label="Name (optional)" error={errors.name}>
          <input id="feedback-name" type="text" autoComplete="name" {...register("name")} className={field} />
        </Field>
        <Field id="feedback-contact" label="Email or WhatsApp, for a reply (optional)" error={errors.contact}>
          <input id="feedback-contact" type="text" {...register("contact")} className={field} />
        </Field>
      </div>

      <label className="flex items-start gap-3 text-sm text-content">
        <input type="checkbox" {...register("isPrivate")} className="mt-1 h-4 w-4 accent-[var(--accent)]" />
        Keep this between me and Lespa
      </label>

      <div className="sr-only" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full disabled:opacity-50 sm:w-auto">
          {isSubmitting ? "Sending..." : "Send feedback"}
        </button>
        {status === "failed" && (
          <p role="alert" className="mt-3 text-sm text-red-400">
            That didn&apos;t send. Please try again.
          </p>
        )}
        <p className="mt-4 max-w-reading text-sm leading-relaxed text-content-secondary">
          Lespa may show your rating, feedback and name on this page, unless you tick the box. Your email or number is
          never shown.
        </p>
      </div>
    </form>
  );
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-content">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-400">{error.message}</p>}
    </div>
  );
}
