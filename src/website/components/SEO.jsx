import { useEffect } from 'react';

export default function SEO({ title, description, canonical }) {
  useEffect(() => {
    // Set document title
    const fullTitle = title 
      ? `${title} | IqraHub Madrasa Platform`
      : `IqraHub – Madrasa Management & Qur'an Progress Platform`;
    document.title = fullTitle;

    // Set meta description
    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', description);
      }
      let ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) {
        ogDesc.setAttribute('content', description);
      }
    }

    // Scroll to top on page navigation
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [title, description, canonical]);

  return null;
}
