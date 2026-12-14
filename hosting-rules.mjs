// Headers and redirects, shared by next.config.ts and scripts/hostinger-zip.mjs.

/** @param {{ isDev: boolean, indexable: boolean }} options */
export function securityHeaders({ isDev, indexable }) {
  /**
   * Static CSP. Pages are statically rendered, so a per-request nonce is not
   * available; Next.js' inline bootstrap scripts therefore need 'unsafe-inline'
   * for scripts. Everything else is locked to this origin: no third-party
   * scripts, frames, fonts or images are allowed. If you later move to dynamic
   * rendering, switch to a nonce-based policy (see docs/SECURITY.md).
   */
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(isDev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");

  const securityHeaders = [
    { key: "Content-Security-Policy", value: csp },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
      key: "Permissions-Policy",
      value:
        "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
    },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    // HSTS without includeSubDomains/preload: those affect every subdomain and
    // should only be enabled after verifying them (see docs/SECURITY.md).
    ...(isDev
      ? []
      : [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000",
          },
        ]),
    // Keep staging / preview deployments out of search engines.
    ...(indexable ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
  ];

  return securityHeaders;
}

// Verified legacy URLs from the WordPress site -> new equivalents.
// See docs/REDIRECTS.md.
export const redirects = [
  // Next.js strips the trailing slash first, so legacy URLs that end in "/"
  // take two permanent hops (slash removed, then the redirect below).
  { source: "/index.php/areas-served", destination: "/service-areas", permanent: true },
  { source: "/index.php/contact", destination: "/contact", permanent: true },
  { source: "/index.php", destination: "/", permanent: true },
  { source: "/index.php/category/blog", destination: "/blog", permanent: true },
  { source: "/index.php/category/blog/page/:n", destination: "/blog", permanent: true },
  { source: "/index.php/georgetown", destination: "/service-areas/georgetown", permanent: true },
  { source: "/index.php/lakeway", destination: "/service-areas/lakeway", permanent: true },
  { source: "/index.php/bee-cave", destination: "/service-areas/bee-cave", permanent: true },
  // Both of these old pages are Thanksgiving (pre-holiday) cleaning pages.
  { source: "/index.php/thanksgiving", destination: "/services/one-time-cleaning", permanent: true },
  { source: "/index.php/contact-2", destination: "/services/one-time-cleaning", permanent: true },
  { source: "/index.php/2024/10/31/contact", destination: "/contact", permanent: true },
];
