import { Link } from 'react-router-dom';

const SPECIALIZATIONS = [
  { to: '/spadek', label: 'Prawo spadkowe' },
  { to: '/cywilne', label: 'Prawo cywilne' },
  { to: '/bankowe', label: 'Kredyty i pożyczki' },
  { to: '/gospodarcze', label: 'Prawo gospodarcze' },
  { to: '/przesyl', label: 'Odszkodowania za przesył' },
  { to: '/ofe', label: 'Zwrot pieniędzy z OFE' },
];

export default function Tiles() {
  return (
    <div className="container">
      <div className="heading" id="specjalizacje">
        <h2 className="heading-text">Specjalizacje</h2>
      </div>
      <div className="moving-background">
        <div className="banner">
          <nav className="tiles" aria-label="Specjalizacje">
            {SPECIALIZATIONS.map(({ to, label }) => (
              <Link key={to} className="tile" to={to}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="spec-bottom">Zachęcamy do kontaktu także w sprawach spoza wskazanych wyżej dziedzin.</p>
      </div>
    </div>
  );
}
