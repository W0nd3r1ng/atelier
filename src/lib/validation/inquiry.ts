import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(150).optional(),
  businessType: z.string().trim().max(100).optional(),
  services: z
    .array(
      z.enum([
        "creative-direction",
        "digital-growth",
        "digital-development",
        "ai-intelligence",
      ]),
    )
    .max(4)
    .default([]),
  message: z.string().trim().min(20).max(4000),
  budget: z.string().trim().max(100).optional(),
  timeline: z.string().trim().max(100).optional(),
  links: z.string().trim().max(500).optional(),
  consent: z.literal(true, {
    error: "Please accept the privacy policy.",
  }),
  website: z.string().max(0).optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
