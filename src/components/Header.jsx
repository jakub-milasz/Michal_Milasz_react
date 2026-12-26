import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../img/stopka.webp';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav
      className="navbar"
      aria-label="Menu główne"
      onKeyDown={(e) => e.key === 'Escape' && close()}
    >
      <div className="wrap navbar-inner">
        <Link to="/" className="navbar-logo" onClick={close}>
          <img src={logo} alt="Kancelaria Adwokacka Michał Milasz – strona główna" width="770" height="324" />
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
        </button>
        <ul id="nav-menu" className={open ? 'nav-menu open' : 'nav-menu'}>
          <li><NavLink to="/" end onClick={close}>Strona główna</NavLink></li>
          <li><a href="#specjalizacje" onClick={close}>Specjalizacje</a></li>
          <li><NavLink to="/o-mnie" onClick={close}>O mnie</NavLink></li>
          <li><a href="#kontakt" onClick={close}>Kontakt</a></li>
          <li><a href="tel:+48783273664" className="nav-phone" onClick={close}>783 273 664</a></li>
        </ul>
      </div>
    </nav>
  );
}
