import { useEffect } from 'react';

const SITE_NAME = 'Adwokat Michał Milasz';

// Sets the browser tab title and meta description for the current page.
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} – ${SITE_NAME}` : `${SITE_NAME} – Kancelaria Adwokacka Kraków`;

    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    }
  }, [title, description]);
}
