function parsePort(value: string | undefined, fallback: number) {
  if (!value) {
    return fallback;
  }

  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function parseOrigins(value: string | undefined) {
  return (value ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function parseBoolean(value: string | undefined, fallback: boolean) {
  if (!value) {
    return fallback;
  }

  return ['1', 'true', 'yes', 'on'].includes(value.toLowerCase());
}

export const env = {
  databaseUrl: process.env.DATABASE_URL,
  host: process.env.OVERLAY_SERVER_HOST ?? '0.0.0.0',
  mockAuthEnabled: parseBoolean(process.env.MOCK_AUTH_ENABLED, true),
  mockBillingEnabled: parseBoolean(process.env.MOCK_BILLING_ENABLED, true),
  port: parsePort(process.env.OVERLAY_SERVER_PORT ?? process.env.PORT, 3001),
  corsOrigins: parseOrigins(process.env.OVERLAY_SERVER_CORS_ORIGINS),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  publicBaseUrl: process.env.OVERLAY_PUBLIC_BASE_URL ?? 'http://localhost:5173',
  stripeSecretKey: process.env.STRIPE_SECRET_KEY,
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
  webPublicDir: process.env.OVERLAY_WEB_PUBLIC_DIR,
};
