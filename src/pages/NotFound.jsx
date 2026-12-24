import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Nie znaleziono strony');

  return (
    <main>
      <div className="not-found">
        <h2>Nie znaleziono strony</h2>
        <p>Strona, której szukasz, nie istnieje lub została przeniesiona.</p>
        <Link to="/">Przejdź do strony głównej</Link>
      </div>
    </main>
  );
}
