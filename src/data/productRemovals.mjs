// These parts are outside the confirmed supply scope.
// Return 404 where there is no equivalent replacement, and keep the source for recovery.
export const removedProductSlugs = new Set([
  'large-diameter-flanges',
  'nickel-swiss-machining-parts',
  'aerospace-precision-shafts',
  'aerospace-connector-pins',
  'aerospace-precision-terminals',
  'satellite-connectors',
  'ev-battery-connectors',
  'ev-charging-gun',
  'ev-charging-plug',
  'ev-charging-connector',
  'precision-turned-ev-charging-pins',
  'aerospace-fittings',
  'turned-cooling-fittings',
  'precision-actuator-parts',
  'cylinder-head-machining',
  'cnc-propeller-machining',
  'motor-shaft',
  'reducer-shaft',
  'stainless-steel-precision-turning-shaft',
  'aluminum-shafts-cnc-turning',
]);
export const removedProductRoutes = [...removedProductSlugs].map(slug => `/custom-cnc-parts/${slug}`);
export const isRemovedProductRoute = route => removedProductRoutes.includes(`/${route.replace(/^\/+|\/+$/g, '')}`);
