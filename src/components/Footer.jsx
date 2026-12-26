import logo from '../img/stopka.webp';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <img src={logo} alt="Kancelaria Adwokacka Michał Milasz" width="770" height="324" loading="lazy" />
        <div>
          <h2>Kraków</h2>
          <p>ul. Jana Kasprowicza 12/4<br />31-523 Kraków</p>
        </div>
        <div>
          <h2>Brzesko</h2>
          <p>ul. Piłkarska 25<br />32-800 Brzesko (Bucze)</p>
        </div>
        <div>
          <h2>Informacje</h2>
          <p>
            NIP: 8692008386<br />
            <a href="/polityka-prywatnosci" target="_blank" rel="noopener noreferrer">Polityka Prywatności</a>
          </p>
        </div>
      </div>
      <p className="wrap footer-copy">&copy; {new Date().getFullYear()} Jakub Milasz. Wszelkie prawa zastrzeżone.</p>
    </footer>
  );
}
