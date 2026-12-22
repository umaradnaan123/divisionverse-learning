import React, { useEffect } from 'react';

interface PageHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
}

export const PageHead: React.FC<PageHeadProps> = ({ title, description, canonicalPath = '/' }) => {
  useEffect(() => {
    document.title = `${title} | DivisionVerse`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `https://divisionverse.app${canonicalPath}`);
    }
  }, [title, description, canonicalPath]);

  return null;
};
