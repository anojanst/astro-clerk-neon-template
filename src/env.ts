import { z } from "zod";

const envSchema = z.object({
  PUBLIC_CLERK_PUBLISHABLE_KEY: z.string().startsWith("pk_"),
  CLERK_SECRET_KEY: z.string().startsWith("sk_"),
  DATABASE_URL: z.url(),
});

export const env = envSchema.parse(process.env);
