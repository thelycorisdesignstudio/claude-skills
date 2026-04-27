import { useEffect } from 'react';

const BASE_URL = 'https://skillsforclaude.thelycoris.com';
const SITE_NAME = 'SkillsforClaude';

export default function useSEO({ title, description, path = '/', type = 'website', jsonLd = null, article = null }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Expert SKILL.md Files for Claude AI`;
    const fullUrl = `${BASE_URL}${path}`;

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

    const setLink = (rel, key, value) => {
      const selector = key ? `link[rel="${rel}"][hreflang="${key}"]` : `link[rel="${rel}"]`;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        if (key) el.setAttribute('hreflang', key);
        document.head.appendChild(el);
      }
      el.setAttribute('href', value);
    };

    if (description) {
      setMeta('name', 'description', description);
      setMeta('property', 'og:description', description);
      setMeta('name', 'twitter:description', description);
    }

    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:url', fullUrl);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:locale', 'en_US');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:card', 'summary_large_image');

    setLink('canonical', null, fullUrl);
    setLink('alternate', 'en', fullUrl);
    setLink('alternate', 'x-default', fullUrl);

    if (article) {
      setMeta('property', 'article:published_time', article.publishedTime || '');
      setMeta('property', 'article:author', article.author || 'Lycoris Labs');
      setMeta('property', 'article:section', article.section || '');
      if (article.tags) {
        article.tags.forEach((tag) => {
          const el = document.createElement('meta');
          el.setAttribute('property', 'article:tag');
          el.setAttribute('content', tag);
          el.setAttribute('data-seo-tag', 'true');
          document.head.appendChild(el);
        });
      }
    }

    let jsonLdEl = document.querySelector('script[data-seo-jsonld]');
    if (jsonLd) {
      if (!jsonLdEl) {
        jsonLdEl = document.createElement('script');
        jsonLdEl.setAttribute('type', 'application/ld+json');
        jsonLdEl.setAttribute('data-seo-jsonld', 'true');
        document.head.appendChild(jsonLdEl);
      }
      jsonLdEl.textContent = JSON.stringify(jsonLd);
    } else if (jsonLdEl) {
      jsonLdEl.remove();
    }

    return () => {
      document.title = `${SITE_NAME} — Expert SKILL.md Files for Claude AI`;
      const dynamicTags = document.querySelectorAll('meta[data-seo-tag]');
      dynamicTags.forEach((el) => el.remove());
      if (jsonLdEl && jsonLdEl.parentNode) jsonLdEl.remove();
    };
  }, [title, description, path, type, jsonLd, article]);
}
