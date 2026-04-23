import { useEffect } from 'react';

const BASE_URL = 'https://skillsforclaude.com';
const SITE_NAME = 'SkillsforClaude';

export default function useSEO({ title, description, path = '/', type = 'website' }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Expert SKILL.md Files for Claude AI`;

    document.title = fullTitle;

    const setMeta = (attr, key, value) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    if (description) {
      setMeta('name', 'description', description);
      setMeta('property', 'og:description', description);
      setMeta('name', 'twitter:description', description);
    }

    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:url', `${BASE_URL}${path}`);
    setMeta('property', 'og:type', type);
    setMeta('name', 'twitter:title', fullTitle);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${BASE_URL}${path}`);

    return () => {
      document.title = `${SITE_NAME} — Expert SKILL.md Files for Claude AI`;
    };
  }, [title, description, path, type]);
}
