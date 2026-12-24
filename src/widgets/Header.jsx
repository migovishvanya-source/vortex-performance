import { useEffect, useState } from 'react';
import { images } from '../assets/images';
import { ThemeToggle, Button } from '../shared/ui';
import { useSite } from '../shared/site-context';
import './Header.css';

const SERVICES = [
  { label: 'Тюнінг / Дітейлінг', page: 'tuning' },
  { label: 'СТО / Шиномонтаж', page: 'tires' },
  { label: 'Зовнішній тюнінг / Автоелектрика', page: 'exterior' },
  { label: 'Продаж / Підбір автозапчастин', page: 'parts' },
];

export function Header({ theme, onToggleTheme }) {
  const { navigate, openModal, openMenu } = useSite();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [servicesEl, setServicesEl] = useState(null);

  useEffect(() => {
    if (!servicesOpen) return undefined;
    const onDocClick = (e) => {
      if (!servicesEl?.contains(e.target)) setServicesOpen(false);
    };
    const onKeyDown = (e) => e.key === 'Escape' && setServicesOpen(false);
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [servicesOpen, servicesEl]);

  return (
    <header className="header">
      <a
        className="header__logo"
        href="#/"
        onClick={(e) => {
          e.preventDefault();
          navigate('home');
        }}
      >
        <img className="header__logo-image" src={images.logo} alt="Логотип VORTEX PERFORMANCE" />
        <span className="header__logo-text">VORTEX PERFORMANCE</span>
      </a>

      <nav className="header__links" aria-label="Головне меню">
        <div className="header__services" ref={setServicesEl}>
          <button
            type="button"
            className="header__pill header__pill--button"
            aria-expanded={servicesOpen}
            aria-haspopup="true"
            onClick={() => setServicesOpen((open) => !open)}
          >
            Послуги
          </button>
          {servicesOpen && (
            <nav className="header__dropdown" aria-label="Послуги">
              {SERVICES.map((service) => (
                <a
                  key={service.page}
                  className="header__dropdown-link"
                  href={`#/${service.page}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setServicesOpen(false);
                    navigate(service.page);
                  }}
                >
                  {service.label}
                </a>
              ))}
            </nav>
          )}
        </div>
        <Button className="header__pill header__pill--button" onClick={() => openModal('office')}>
          Кабінет
        </Button>
      </nav>

      <div className="header__mobile-actions">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        <button type="button" className="header__menu" aria-label="Відкрити меню" onClick={openMenu}>
          <span aria-hidden="true">☰</span>
        </button>
      </div>

      <div className="header__theme">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  );
}
