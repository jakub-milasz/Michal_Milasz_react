import { Link } from 'react-router-dom';
import logo from '../img/stopka.webp';

export default function Header() {
  return (
    <>
      <nav className="navbar-container" aria-label="Menu główne">
        <ul className="nav-menu">
          <li className="nav-item"><Link to="/">STRONA GŁÓWNA</Link></li>
          <li className="nav-item"><a href="#specjalizacje">SPECJALIZACJE</a></li>
          <li className="nav-item"><Link to="/o-mnie">O MNIE</Link></li>
          <li className="nav-item"><a href="#kontakt">KONTAKT</a></li>
        </ul>
      </nav>

      <header className="hero-section">
        <div className="hero-text-wrapper">
          <div className="title-underline">
            <h1 className="hero-title">Zaufanie. Doświadczenie. Skuteczność.</h1>
            <div className="fading-gold-line"></div>
          </div>
          <p className="hero-subtitle">
            Reprezentujemy Klientów z pełnym zaangażowaniem,<br />
            oferując kompleksową pomoc prawną.
          </p>
        </div>
        <div className="hero-logo-wrapper">
          <img src={logo} alt="Kancelaria Adwokacka Michał Milasz" className="logo-img" width="770" height="324" />
        </div>
      </header>
    </>
  );
}
