import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Nie znaleziono strony');

  return (
    <>
      <PageHero title="Nie znaleziono strony" />
      <main>
        <div className="page">
          <p>Strona, której szukasz, nie istnieje lub została przeniesiona.</p>
          <Link className="text-link" to="/">Przejdź do strony głównej</Link>
        </div>
      </main>
    </>
  );
}
