/**
 * The one typed settings module for the site (standards 1.10, site-stack 6).
 * Every canonical URL, og:url, and the sitemap are built from SITE_URL.
 */

export const SITE_NAME = "Countersign";

/** Stands in until the domain is picked (legal call 2). Never shipped. */
export const PLACEHOLDER_SITE_URL = "https://example.invalid";

/** The canonical origin: https, no trailing slash (W-0169). */
export const SITE_URL: string = PLACEHOLDER_SITE_URL;

/**
 * Stops a production build that would ship the wrong canonical domain.
 *
 * Preconditions: none. Postconditions: returns only when the build is not a
 * production build, or when siteUrl is a real https origin with no trailing
 * slash; otherwise throws with the fix.
 */
export function assertSiteUrlReady(siteUrl: string, isProductionBuild: boolean): void {
  if (!isProductionBuild) return;
  if (siteUrl === PLACEHOLDER_SITE_URL) {
    throw new Error(
      `SITE_URL in app/config/site.ts is still the placeholder (${PLACEHOLDER_SITE_URL}). ` +
        "Set the real domain before a production build (W-0169), or run npm run build:preview.",
    );
  }
  if (!siteUrl.startsWith("https://") || siteUrl.endsWith("/")) {
    throw new Error(
      `SITE_URL must start with https:// and have no trailing slash; got ${siteUrl}.`,
    );
  }
}
