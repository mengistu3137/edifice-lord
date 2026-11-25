import { z } from "zod";

const envSchema = z.object({
  VITE_API_BASE_URL: z
    .string()
    .url("VITE_API_BASE_URL must be a valid HTTP/HTTPS URL"),
  VITE_APP_NAME: z.string().default("Beekan Bakery Bakery"),
  VITE_DEFAULT_LOCALE: z.string().default("en-ET"),
  VITE_CURRENCY_CODE: z.string().default("ETB"),
});

const parsed = envSchema.safeParse(import.meta.env);

if (!parsed.success) {
  console.error(
    "Invalid frontend environment variables:",
    parsed.error.format(),
  );
  throw new Error("Application environment validation failed");
}

export const env = Object.freeze(parsed.data);
