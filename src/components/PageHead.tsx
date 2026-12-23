import React, { useEffect } from 'react';

interface PageHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
}

const SITE_ORIGIN = 'https://umaradnaan123.github.io/divisionverse-learning';

export const PageHead: React.FC<PageHeadProps> = ({ title, description, canonicalPath = '/' }) => {
  useEffect(() => {
    const fullTitle = title.includes('DivisionVerse') ? title : `${title} | DivisionVerse`;
    document.title = fullTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const fullUrl = `${SITE_ORIGIN}${normalizedPath}`;

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', fullUrl);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', fullTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', fullUrl);
  }, [title, description, canonicalPath]);

  return null;
};
