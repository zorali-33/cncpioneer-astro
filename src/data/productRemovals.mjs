// These parts are outside the confirmed supply scope.
// Return 404 where there is no equivalent replacement, and keep the source for recovery.
export const removedProductSlugs = new Set([
  'large-diameter-flanges',
  'nickel-swiss-machining-parts',
]);
export const removedProductRoutes = [...removedProductSlugs].map(slug => `/custom-cnc-parts/${slug}`);
export const isRemovedProductRoute = route => removedProductRoutes.includes(`/${route.replace(/^\/+|\/+$/g, '')}`);
