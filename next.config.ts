import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  // The share card routes read pictures from /public, which makes the build bundle
  // all of /public with them. The app downloads alone pass Vercel's 250 MB limit.
  outputFileTracingExcludes: {
    "/**": ["public/**/*.apk", "public/**/*.exe", "public/downloads/**"],
  },

  images: {
    // AVIF first: about 20–30% smaller than WebP at the same quality.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },

  allowedDevOrigins: [
    "ais-dev-b5jyngw2ykzm5stbbly344-337647498459.europe-west1.run.app",
    "*.europe-west1.run.app",
    "*.run.app",
  ],

  async redirects() {
    return [
      // Contact used to be its own page and is now a section of the home page.
      // Anything already pointing at the old URL — a signature, a card, a
      // link someone saved — still lands on the form.
      { source: "/contact", destination: "/#contact", permanent: true },
      // PocketDeck was called Phone Webcam until version 2.
      { source: "/products/phone-webcam", destination: "/products/pocketdeck", permanent: true },
    ];
  },
};

export default nextConfig;
