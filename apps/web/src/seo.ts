import art from './data/destinationArt.json';
const pages: Record<string, [string, string]> = {
  '/': [
    'Travel guides and trip planning',
    'Explore the GlobeTales demonstration catalogue of countries, city guides and local food.',
  ],
  '/destinations': [
    'Explore destinations',
    'Browse 11 countries and compare sample city guides by continent.',
  ],
  '/budget-planner': [
    'Travel budget planner',
    'Estimate room and meal costs with sample prices or your own rates.',
  ],
  '/food': [
    'Discover local flavours',
    'Browse demonstration menus, ingredients and dish guides by destination.',
  ],
  '/photography': [
    'Photography credits',
    'Review Wikimedia Commons photographers, source records and CC0 dedications.',
  ],
  '/about': [
    'About GlobeTales',
    'Learn how GlobeTales presents illustrative travel and food guides.',
  ],
  '/search': [
    'Search GlobeTales',
    'Filter destinations, compare cities and explore the interactive world map.',
  ],
  '/design-system': ['Design system', 'Preview GlobeTales interface components.'],
};
export const routes = [
  ...Object.keys(pages).filter((p) => !['/search', '/design-system'].includes(p)),
  ...Object.keys(art).map((k) => '/destinations/' + k),
];
const label = (slug: string) =>
  slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
export function metadata(path: string, origin: string) {
  const route = path.replace(/\/+$/, '') || '/';
  const key = route.slice('/destinations/'.length);
  const isGuide = route.startsWith('/destinations/') && Object.hasOwn(art, key);
  const cuisine =
    /^\/food\/[a-z0-9-]+$/.test(route) ||
    (route.startsWith('/food/country/') &&
      Object.hasOwn(art, route.slice('/food/country/'.length)));
  const name = isGuide ? key.split('/').reverse().map(label).join(', ') : '';
  const [heading, description] = isGuide
    ? [
        name + ' travel guide',
        'Explore ' +
          name +
          ' with this demonstration guide to local food, sightseeing and trip planning.',
      ]
    : (pages[route] ??
      (cuisine
        ? [
            route
              .slice(6)
              .replace(/^country\//, '')
              .split('/')
              .reverse()
              .map(label)
              .join(', ') + (route.startsWith('/food/country/') ? ' cuisine' : ' dish guide'),
            'Explore sample food information for ' +
              route.split('/').slice(2).map(label).join(' / ') +
              '.',
          ]
        : ['Page not found', 'This address has no GlobeTales guide.']));
  const title = heading + ' | GlobeTales';
  const canonical = origin + route;
  const image =
    origin + (isGuide ? '/destinations-art/' + key + '.webp' : '/media/kinkaku-1280.webp');
  const structured = {
    '@context': 'https://schema.org',
    '@type': route === '/' ? 'WebSite' : 'WebPage',
    name: heading,
    url: canonical,
    description,
    ...(isGuide ? { about: { '@type': 'TouristDestination', name } } : {}),
  };
  return {
    heading,
    title,
    description,
    canonical,
    image,
    structured,
    index: routes.includes(route) || cuisine,
  };
}
export function siteOrigin(value: string) {
  const url = new URL(value);
  if (
    url.origin !== value ||
    !(
      url.protocol === 'https:' ||
      (url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname))
    )
  )
    throw new Error('Set VITE_SITE_URL to a bare HTTPS origin or local preview origin');
  return url.origin;
}
export function tags(m: ReturnType<typeof metadata>) {
  return {
    'og:title': m.title,
    'og:description': m.description,
    'og:url': m.canonical,
    'og:type': 'website',
    'og:image': m.image,
    'og:image:alt': m.image.includes('/destinations-art/')
      ? 'AI illustration for ' + m.heading
      : 'Golden pavilion at Kinkaku-ji, Kyoto',
  };
}
