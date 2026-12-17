"use server";

import "server-only";
import { headers } from "next/headers";
import { Resend } from "resend";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { inquirySchema, type InquiryInput } from "@/lib/validation/inquiry";

export type InquiryActionState =
  | { ok: true }
  | {
      ok: false;
      message?: string;
      fieldErrors?: Partial<Record<keyof InquiryInput, string[]>>;
    };

export async function submitInquiry(
  _previousState: InquiryActionState,
  formData: FormData,
): Promise<InquiryActionState> {
  const parsed = inquirySchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company") || undefined,
    businessType: formData.get("businessType") || undefined,
    services: formData.getAll("services"),
    message: formData.get("message"),
    budget: formData.get("budget") || undefined,
    timeline: formData.get("timeline") || undefined,
    links: formData.get("links") || undefined,
    consent: formData.get("consent") === "on",
    website: formData.get("website") || "",
  });

  if (!parsed.success) {
    return {
      ok: false,
      fieldErrors: parsed.error.flatten().fieldErrors as Partial<
        Record<keyof InquiryInput, string[]>
      >,
    };
  }

  if (parsed.data.website) return { ok: true };

  const rateUrl = process.env.UPSTASH_REDIS_REST_URL;
  const rateToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (rateUrl && rateToken) {
    const requestHeaders = await headers();
    const forwarded = requestHeaders.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || "unknown";
    const ratelimit = new Ratelimit({
      redis: new Redis({ url: rateUrl, token: rateToken }),
      limiter: Ratelimit.slidingWindow(5, "1 h"),
    });
    const limit = await ratelimit.limit(ip);
    if (!limit.success) {
      return {
        ok: false,
        message: "Please wait before sending another inquiry.",
      };
    }
  }

  const payload = [
    `Name: ${parsed.data.name}`,
    `Email: ${parsed.data.email}`,
    `Company: ${parsed.data.company ?? "Not provided"}`,
    `Business type: ${parsed.data.businessType ?? "Not provided"}`,
    `Services: ${parsed.data.services.join(", ") || "Not specified"}`,
    `Budget: ${parsed.data.budget ?? "Not provided"}`,
    `Timeline: ${parsed.data.timeline ?? "Not provided"}`,
    `Links: ${parsed.data.links ?? "Not provided"}`,
    "",
    parsed.data.message,
  ].join("\n");

  if (!process.env.RESEND_API_KEY) {
    console.log("INQUIRY (development):", payload);
    return { ok: true };
  }

  if (!process.env.INQUIRY_FROM_EMAIL || !process.env.INQUIRY_TO_EMAIL) {
    return { ok: false, message: "The inquiry service is not configured yet." };
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: process.env.INQUIRY_FROM_EMAIL,
      to: process.env.INQUIRY_TO_EMAIL,
      subject: `ATELIER inquiry — ${parsed.data.name}`,
      text: payload,
    });
    return { ok: true };
  } catch {
    return {
      ok: false,
      message: "We could not send your inquiry. Please try again.",
    };
  }
}
