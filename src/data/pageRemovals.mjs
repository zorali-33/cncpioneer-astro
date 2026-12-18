import { removedBlogRoutes } from './blogRemovals.mjs';
import { removedProductRoutes } from './productRemovals.mjs';
import { removedMaterialRoutes } from './materialRedirects.mjs';
import { removedIndustryRoutes } from './industryRedirects.mjs';
import { normalizePagePath, retiredPagePaths, pageRedirects } from './siteUrls.mjs';

// One removal registry for development, static hosting and sitemap generation.
// Archived source content stays available for recovery, without a public route.
export const notFoundPagePaths = new Set([
  ...removedBlogRoutes, ...removedProductRoutes, ...removedMaterialRoutes, ...removedIndustryRoutes, ...retiredPagePaths,
].filter(route => !Object.hasOwn(pageRedirects, route)));

export function isNotFoundPagePath(pathname) {
  let decoded = pathname;
  try { decoded = decodeURIComponent(pathname); } catch { /* Keep malformed paths unchanged. */ }
  return notFoundPagePaths.has(normalizePagePath(decoded.replace(/\/+$/, '')));
}

export const notFoundPathVariants = (route) => [route, route + '/', route + '/index.html'];
