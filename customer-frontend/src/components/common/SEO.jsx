import React, { useEffect } from 'react';

const SITE_URL = 'https://greenbirddesigners.com';
const DEFAULT_TITLE = 'GreenBird Designers | You Imagine It. We Stitch It. | Luxury Bespoke Tailoring';
const DEFAULT_DESCRIPTION = 'GreenBird Designers is a luxury bespoke tailoring atelier specializing in handcrafted Indian wedding wear, bridal lehengas, royal sherwanis, designer bandhgalas, and bespoke couture made to your exact measurements.';
const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop';

/**
 * Technical SEO Head Manager
 * Dynamically injects title, canonical, meta descriptions, Open Graph, Twitter Cards, and Schema.org JSON-LD
 */
export const SEO = ({
  title,
  description,
  canonical,
  image,
  type = 'website',
  schemaJson = null
}) => {
  const fullTitle = title
    ? `${title} | GreenBird Designers`
    : DEFAULT_TITLE;

  const metaDesc = description || DEFAULT_DESCRIPTION;
  const canonicalUrl = canonical
    ? `${SITE_URL}${canonical.startsWith('/') ? canonical : `/${canonical}`}`
    : SITE_URL;
  const metaImg = image || DEFAULT_IMAGE;

  useEffect(() => {
    // 1. Title
    document.title = fullTitle;

    // Helper for meta tags
    const setMetaTag = (selector, attribute, value) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        if (selector.startsWith('meta[name=')) {
          const name = selector.match(/name="([^"]+)"/)?.[1];
          if (name) element.setAttribute('name', name);
        } else if (selector.startsWith('meta[property=')) {
          const prop = selector.match(/property="([^"]+)"/)?.[1];
          if (prop) element.setAttribute('property', prop);
        }
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };

    // 2. Standard Meta Tags
    setMetaTag('meta[name="description"]', 'content', metaDesc);
    setMetaTag('meta[name="robots"]', 'content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    // 3. Open Graph Metadata
    setMetaTag('meta[property="og:title"]', 'content', fullTitle);
    setMetaTag('meta[property="og:description"]', 'content', metaDesc);
    setMetaTag('meta[property="og:url"]', 'content', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'content', metaImg);
    setMetaTag('meta[property="og:type"]', 'content', type);
    setMetaTag('meta[property="og:site_name"]', 'content', 'GreenBird Designers');

    // 4. Twitter Card
    setMetaTag('meta[name="twitter:card"]', 'content', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'content', fullTitle);
    setMetaTag('meta[name="twitter:description"]', 'content', metaDesc);
    setMetaTag('meta[name="twitter:image"]', 'content', metaImg);

    // 5. Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // 6. Schema.org JSON-LD injection
    const existingSchemaScript = document.getElementById('greenbird-schema-jsonld');
    if (existingSchemaScript) {
      existingSchemaScript.remove();
    }

    if (schemaJson) {
      const script = document.createElement('script');
      script.id = 'greenbird-schema-jsonld';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schemaJson);
      document.head.appendChild(script);
    }

    return () => {
      // Cleanup on unmount if needed
      const injectedScript = document.getElementById('greenbird-schema-jsonld');
      if (injectedScript) injectedScript.remove();
    };
  }, [fullTitle, metaDesc, canonicalUrl, metaImg, type, schemaJson]);

  return null;
};

export default SEO;

