import { useState } from 'react';
import logo from '../../assets/Logo.svg';
import { Button } from '../../shared/ui/Button/Button';
import { ThemeToggle } from '../../shared/ui/ThemeToggle/ThemeToggle';
import './Header.css';

export const Header = ({ onOpenModal }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="vp-header">
      <div className="vp-header__container">
        <a href="/" className="vp-header__logo">
          <img src={logo} alt="Vortex Performance" className="vp-header__logo-img" />
        </a>

        <div className={`vp-header__actions ${menuOpen ? 'vp-header__actions--open' : ''}`}>
          <ThemeToggle />
          <Button variant="primary" size="sm" onClick={() => onOpenModal('services')}>
            Послуги
          </Button>
          <Button variant="primary" size="sm" onClick={() => onOpenModal('login')}>
            Кабінет
          </Button>
        </div>

        <button
          type="button"
          className="vp-header__burger"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Відкрити меню"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
    </header>
  );
};