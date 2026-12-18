// Related industry pages are consolidated; unsupported sectors return 404.
export const industryRedirects = {
  '/industries/robotics-cnc-machining': '/industries/robotics',
  '/industries/semiconductor-cnc-machining': '/industries/semiconductor',
  '/industries/humanoid-robot-cnc-machining': '/industries/robotics',
  '/industries/medical-swiss-machining': '/industries/medical',
};

export const removedIndustryRoutes = new Set([
  'aerospace', 'aerospace-swiss-machining', 'automotive', 'automotive-swiss-machining',
  'defense', 'defense-swiss-machining', 'evtol', 'oil-gas', 'oil-gas-swiss-machining',
  'railway', 'satellites', 'server', 'railroad-machining-services', 'defense-precision-machining',
].map(slug => '/industries/' + slug));

export const isRemovedIndustry = route => removedIndustryRoutes.has('/' + route.replace(/^\/+|\/+$/g, ''));
export const isRetiredIndustry = route => Object.hasOwn(industryRedirects, '/' + route.replace(/^\/+|\/+$/g, '')) || isRemovedIndustry(route);
