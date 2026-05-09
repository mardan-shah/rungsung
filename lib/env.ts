type EnvKey =
  | "NEXT_PUBLIC_APP_URL"
  | "MONGODB_URI"
  | "MONGODB_DB_NAME"
  | "S3_ENDPOINT"
  | "S3_BUCKET_NAME"
  | "S3_ACCESS_KEY_ID"
  | "S3_SECRET_ACCESS_KEY"
  | "NEXT_PUBLIC_S3_URL"
  | "RESEND_API_KEY"
  | "RESEND_FROM_EMAIL"
  | "RESEND_ADMIN_EMAIL"
  | "ADMIN_EMAIL"
  | "ADMIN_PASSWORD"
  | "SESSION_SECRET"
  | "DEFAULT_CURRENCY";

function readEnv(key: EnvKey, fallback?: string) {
  const value = process.env[key] ?? fallback;

  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
}

function readOptionalEnv(key: EnvKey) {
  return process.env[key] ?? undefined;
}

export const env = {
  appUrl: readOptionalEnv("NEXT_PUBLIC_APP_URL") ?? "http://localhost:3000",
  mongodbUri: readOptionalEnv("MONGODB_URI"),
  mongodbDbName: readOptionalEnv("MONGODB_DB_NAME") ?? "rungsang",
  s3Endpoint: readOptionalEnv("S3_ENDPOINT"),
  s3BucketName: readOptionalEnv("S3_BUCKET_NAME"),
  s3AccessKeyId: readOptionalEnv("S3_ACCESS_KEY_ID"),
  s3SecretAccessKey: readOptionalEnv("S3_SECRET_ACCESS_KEY"),
  s3PublicUrl: readOptionalEnv("NEXT_PUBLIC_S3_URL"),
  resendApiKey: readOptionalEnv("RESEND_API_KEY"),
  resendFromEmail: readOptionalEnv("RESEND_FROM_EMAIL"),
  resendAdminEmail: readOptionalEnv("RESEND_ADMIN_EMAIL"),
  adminEmail: readOptionalEnv("ADMIN_EMAIL"),
  adminPassword: readOptionalEnv("ADMIN_PASSWORD"),
  sessionSecret: readOptionalEnv("SESSION_SECRET"),
  defaultCurrency: readOptionalEnv("DEFAULT_CURRENCY") ?? "PKR",
} as const;

export { readEnv, readOptionalEnv };
