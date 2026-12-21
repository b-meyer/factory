/**
 * Site-wide facts. `vite.config.ts` reads `url` for the sitemap, so the canonical origin lives only
 * here.
 */
export const SITE = {
  /**
   * Site name, used in page titles.
   */
  name: 'Factory',
  /**
   * Production origin: scheme + host, no trailing slash.
   */
  // Unconfirmed: factory.bmeyer.xyz resolves in DNS but has not been verified as the SWA custom domain.
  url: 'https://factory.bmeyer.xyz',
} as const;
