import z from "zod";

const configSchema = z.object({
  PORT: z.coerce.number(),
  APPLICATION_NAME: z.string(),
  BASE_URL: z.string(),

  DB_HOST: z.string(),
  DB_PORT: z.coerce.number(),
  DB_USER: z.string(),
  DB_PASSWORD: z.string(),
  DB_REQUEST_TIMEOUT: z.coerce.number(),

  JWT_ACCESS_TOKEN_SECRET: z.string(),

  GENERATE_EXAMPLE_ACCESS_TOKEN: z.coerce.boolean(),
});

export function validateConfig(config: unknown) {
  return configSchema.parse(config);
}
