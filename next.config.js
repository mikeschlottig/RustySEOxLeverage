/**
 * Next.js config that sets `output: "export"`, so `next build` writes a fully static site.
 * Byte-identical to next.config.mjs.
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
};

module.exports = nextConfig;
