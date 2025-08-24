import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.SENTRY_DSN || "https://example@sentry.io/project-id",
  debug: false,
});
