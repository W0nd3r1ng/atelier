"use client";

import { useActionState } from "react";
import { submitInquiry } from "@/lib/actions/submit-inquiry";
import { Button } from "@/components/ui/Button";
import { FieldError, Input, Label, Textarea } from "@/components/ui/Field";

const serviceOptions = [
  ["creative-direction", "Creative Direction"],
  ["digital-growth", "Digital Growth"],
  ["digital-development", "Digital Development"],
  ["ai-intelligence", "AI & Intelligence"],
] as const;

export function InquiryForm({ preselected }: { preselected?: string }) {
  const [state, action, pending] = useActionState(submitInquiry, { ok: false });

  if (state.ok) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-card border-accent/30 bg-surface border p-8"
      >
        <h2 className="text-h3">Thank you.</h2>
        <p className="text-text-muted mt-3">Your inquiry has been received.</p>
      </div>
    );
  }

  const errors = state.fieldErrors;
  return (
    <form action={action} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            aria-invalid={Boolean(errors?.name)}
            aria-describedby={errors?.name ? "name-error" : undefined}
          />
          {errors?.name ? (
            <FieldError id="name-error">{errors.name[0]}</FieldError>
          ) : null}
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors?.email)}
            aria-describedby={errors?.email ? "email-error" : undefined}
          />
          {errors?.email ? (
            <FieldError id="email-error">{errors.email[0]}</FieldError>
          ) : null}
        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" autoComplete="organization" />
        </div>
        <div>
          <Label htmlFor="businessType">Business type</Label>
          <Input id="businessType" name="businessType" />
        </div>
      </div>
      <fieldset>
        <legend className="mb-3 text-sm font-medium">
          Services of interest
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {serviceOptions.map(([value, label]) => (
            <label
              key={value}
              className="border-border flex min-h-11 items-center gap-3 rounded-xl border px-4"
            >
              <input
                type="checkbox"
                name="services"
                value={value}
                defaultChecked={preselected === value}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <Label htmlFor="message">Project description *</Label>
        <Textarea
          id="message"
          name="message"
          minLength={20}
          aria-invalid={Boolean(errors?.message)}
          aria-describedby={errors?.message ? "message-error" : undefined}
        />
        {errors?.message ? (
          <FieldError id="message-error">{errors.message[0]}</FieldError>
        ) : null}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor="budget">Budget</Label>
          <Input id="budget" name="budget" />
        </div>
        <div>
          <Label htmlFor="timeline">Timeline</Label>
          <Input id="timeline" name="timeline" />
        </div>
      </div>
      <div>
        <Label htmlFor="links">Relevant links</Label>
        <Input id="links" name="links" />
      </div>
      <label className="flex min-h-11 items-start gap-3">
        <input type="checkbox" name="consent" className="mt-1" />
        <span>I agree to the privacy policy.</span>
      </label>
      {errors?.consent ? <FieldError>{errors.consent[0]}</FieldError> : null}
      <div
        className="absolute h-px w-px overflow-hidden opacity-0"
        aria-hidden="true"
      >
        <Label htmlFor="website">Leave empty</Label>
        <Input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state.message ? (
        <p role="status" aria-live="polite" className="text-blush">
          {state.message}
        </p>
      ) : null}
      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send inquiry"}
      </Button>
    </form>
  );
}
