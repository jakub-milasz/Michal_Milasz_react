import { NavLink } from 'react-router-dom';

const SPECIALIZATIONS = [
  { to: '/spadek', label: 'Prawo spadkowe', description: 'Stwierdzenie nabycia i odrzucenie spadku, zachowek, dział spadku oraz testamenty.' },
  { to: '/cywilne', label: 'Prawo cywilne', description: 'Nieruchomości, prawa konsumenta, sprawy rodzinne, odszkodowania i dobra osobiste.' },
  { to: '/bankowe', label: 'Kredyty i pożyczki', description: 'Kredyty frankowe, klauzule abuzywne i obrona przed nakazem zapłaty.' },
  { to: '/gospodarcze', label: 'Prawo gospodarcze', description: 'Umowy, RODO, zakładanie działalności i reprezentacja firm w sporach.' },
  { to: '/przesyl', label: 'Odszkodowania za przesył', description: 'Wynagrodzenie za korzystanie z gruntu i ustanowienie służebności przesyłu.' },
  { to: '/ofe', label: 'Zwrot pieniędzy z OFE', description: 'Odzyskiwanie środków zmarłych członków OFE, zapisanych na subkoncie w ZUS.' },
];

export default function Tiles() {
  return (
    <section className="specializations" id="specjalizacje">
      <div className="wrap">
        <h2 className="block-title">Specjalizacje</h2>
        <nav className="spec-grid" aria-label="Specjalizacje">
          {SPECIALIZATIONS.map(({ to, label, description }) => (
            <NavLink key={to} className="spec" to={to}>
              <span className="spec-name">{label}</span>
              <span className="spec-description">{description}</span>
              <span className="spec-arrow" aria-hidden="true">→</span>
            </NavLink>
          ))}
        </nav>
        <p className="spec-bottom">Zachęcam do kontaktu także w sprawach spoza wskazanych wyżej dziedzin.</p>
      </div>
    </section>
  );
}
