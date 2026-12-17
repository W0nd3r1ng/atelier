import "server-only";
import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
  CONTENT_SOURCE: z.enum(["local", "sanity"]).default("local"),
  RESEND_API_KEY: z.string().optional(),
  INQUIRY_FROM_EMAIL: z.string().optional(),
  INQUIRY_TO_EMAIL: z.string().optional(),
  UPSTASH_REDIS_REST_URL: z.string().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().optional(),
  NEXT_PUBLIC_SANITY_PROJECT_ID: z.string().optional(),
  NEXT_PUBLIC_SANITY_DATASET: z.string().optional(),
  SANITY_API_READ_TOKEN: z.string().optional(),
  SANITY_REVALIDATE_SECRET: z.string().optional(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(
    `Invalid environment variables:\n${parsed.error.issues
      .map((issue) => `- ${issue.path.join(".")}: ${issue.message}`)
      .join("\n")}`,
  );
}

export const env = parsed.data;

if (env.CONTENT_SOURCE === "local" && process.env.VERCEL_ENV === "production") {
  throw new Error(
    "CONTENT_SOURCE=local is forbidden in Vercel production. Configure the Sanity adapter and published content.",
  );
}
