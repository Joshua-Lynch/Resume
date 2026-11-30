/* eslint-env node */

// GitHub Pages serves a project repo from /<repo-name>. The deploy workflow passes that path in;
// it is empty for a <username>.github.io repo and for local development.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

// https://github.com/vercel/next.js/blob/master/packages/next/next-server/server/config.ts
const nextConfig = {
  webpack: config => {
    const oneOfRule = config.module.rules.find(rule => rule.oneOf);

    // Next 12 has multiple TS loaders, and we need to update all of them.
    const tsRules = oneOfRule.oneOf.filter(rule => rule.test && rule.test.toString().includes('tsx|ts'));

    tsRules.forEach(rule => {
      // eslint-disable-next-line no-param-reassign
      rule.include = undefined;
    });

    return config;
  },
  // Static export for GitHub Pages: `next build` writes the site to ./out
  output: 'export',
  basePath,
  pageExtensions: ['tsx', 'mdx', 'ts'],
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  reactStrictMode: true,
  swcMinify: true,
  trailingSlash: false,
  images: {
    // No image optimization server on a static host
    unoptimized: true,
  },
};

module.exports = nextConfig;
