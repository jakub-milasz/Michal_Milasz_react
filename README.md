# Kancelaria Adwokacka Michał Milasz – strona internetowa

Strona wizytówka kancelarii adwokackiej (React + Vite, React Router).

## Uruchomienie

```bash
npm install
npm run dev      # serwer deweloperski
npm run build    # build produkcyjny do dist/
npm run preview  # podgląd buildu
npm run lint     # ESLint
```

## Struktura

- `src/components/Layout.jsx` – wspólny układ podstron (menu, hero, specjalizacje, kontakt, baner cookies)
- `src/pages/` – podstrony; każda ustawia tytuł i opis przez `usePageMeta`
- `src/utils/orphanFixer.js` – twarde spacje po jednoliterowych wyrazach (typografia)
- `public/` – favicony, manifest, `robots.txt`, `sitemap.xml`, `_redirects` (SPA na Netlify)

Formularz kontaktowy wysyła dane przez [FormSubmit](https://formsubmit.co) (endpoint AJAX).
Przy dodawaniu nowej podstrony dopisz ją też do `public/sitemap.xml`.
