const { withSentryConfig } = require("@sentry/nextjs");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuration Next.js de base
};

module.exports = withSentryConfig(nextConfig, {
  silent: true,
  org: "your-org",
  project: "alx-rick-and-morty-app",
}, {
  widenClientFileUpload: true,
  transpileClientSDK: true,
  hideSourceMaps: true,
  disableLogger: true,
});
