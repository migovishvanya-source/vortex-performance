import { useCallback, useEffect, useState } from 'react';
import { SiteContext } from './shared/site-context';
import { Button } from './shared/ui';
import { Header, MobileMenu, Footer } from './widgets';
import { AppModals } from './modals/Modals';
import { Home } from './pages/Home';
import { Tuning } from './pages/Tuning';
import { Tires } from './pages/Tires';
import { Exterior } from './pages/Exterior';
import { Parts } from './pages/Parts';
import './styles/App.css';

const PAGES = {
  home: Home,
  tuning: Tuning,
  tires: Tires,
  exterior: Exterior,
  parts: Parts,
};

const readTheme = () => {
  const stored = typeof window !== 'undefined' ? window.localStorage.getItem('vortex-theme') : null;
  return stored === 'light' ? 'light' : 'dark';
};

export default function App() {
  const [page, setPage] = useState('home');
  const [theme, setTheme] = useState(readTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('vortex-theme', theme);
  }, [theme]);

  const navigate = useCallback((nextPage, anchor) => {
    setMenuOpen(false);
    setPage(PAGES[nextPage] ? nextPage : 'home');
    window.requestAnimationFrame(() => {
      if (anchor) {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0 });
      }
    });
  }, []);

  const openModal = useCallback((name) => {
    setMenuOpen(false);
    setModal(name);
  }, []);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeModal = useCallback(() => setModal(null), []);
  const toggleTheme = useCallback(() => setTheme((current) => (current === 'dark' ? 'light' : 'dark')), []);

  const Page = PAGES[page];

  return (
    <SiteContext.Provider value={{ navigate, openModal, openMenu }}>
      <div className="app">
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <div className="app__content">
          <Page />
        </div>
        <Footer />
        <div className="mobile-cta">
          <Button fullWidth onClick={() => openModal('booking')}>Залишити заявку</Button>
        </div>
        {menuOpen && <MobileMenu open={menuOpen} onClose={closeMenu} />}
        <AppModals modal={modal} onClose={closeModal} onOpen={openModal} />
      </div>
    </SiteContext.Provider>
  );
}
