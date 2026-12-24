import { useEffect } from 'react';
import { useSite } from '../shared/site-context';
import './MobileMenu.css';

const MENU_ITEMS = [
  { label: 'Головна', page: 'home' },
  { label: 'Тюнінг / Дітейлінг', page: 'tuning' },
  { label: 'СТО / Шиномонтаж', page: 'tires' },
  { label: 'Зовнішній тюнінг / Автоелектрика', page: 'exterior' },
  { label: 'Запчастини', page: 'parts' },
];

export function MobileMenu({ open, onClose }) {
  const { navigate } = useSite();

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Меню">
      <div className="mobile-menu__header">
        <span className="mobile-menu__title">Меню</span>
        <button type="button" className="mobile-menu__close" aria-label="Закрити меню" onClick={onClose}>
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <nav aria-label="Мобільне меню">
        {MENU_ITEMS.map((item) => (
          <a
            key={item.page}
            className="mobile-menu__item"
            href={`#/${item.page === 'home' ? '' : item.page}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(item.page);
              onClose();
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
