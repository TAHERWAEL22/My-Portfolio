/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Add external domains here if you ever use next/image with remote URLs
    // domains: ['example.com'],
  },
  async redirects() {
    return [
      // The standalone STREX card is gone; its page lives on as the suite.
      { source: "/projects/strex", destination: "/projects/strex-suite", permanent: true },
    ];
  },
};

module.exports = nextConfig;
