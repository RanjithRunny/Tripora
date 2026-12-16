import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { metadata, siteOrigin, tags } from './seo';

export function RouteMetadata() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const m = metadata(
      pathname,
      import.meta.env.VITE_SITE_URL
        ? siteOrigin(import.meta.env.VITE_SITE_URL)
        : window.location.origin,
    );
    document.title = m.title;
    function ensure<K extends keyof HTMLElementTagNameMap>(tag: K, attr: string, value: string) {
      const el =
        document.head.querySelector<HTMLElementTagNameMap[K]>(
          tag + '[' + attr + '="' + value + '"]',
        ) ?? document.createElement(tag);
      el.setAttribute(attr, value);
      if (!el.isConnected) document.head.append(el);
      return el;
    }
    ensure('link', 'rel', 'canonical').href = m.canonical;
    ensure('meta', 'name', 'description').content = m.description;
    const robots = document.head.querySelector('meta[data-route-robots]');
    if (m.index) robots?.remove();
    else if (!robots) {
      const tag = document.createElement('meta');
      tag.name = 'robots';
      tag.content = 'noindex,follow';
      tag.dataset.routeRobots = '';
      document.head.append(tag);
    }
    for (const [key, value] of Object.entries(tags(m)))
      ensure('meta', 'property', key).content = value;
    const script = ensure('script', 'type', 'application/ld+json');
    script.textContent = JSON.stringify(m.structured);
    if (!location.hash) {
      document.getElementById('main')?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname]);
  return null;
}
