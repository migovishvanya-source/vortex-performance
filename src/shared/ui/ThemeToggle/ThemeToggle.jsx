import { useEffect, useState } from 'react';
import { Button } from '../Button/Button';

export const ThemeToggle = () => {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <Button variant="secondary" size="sm" onClick={toggleTheme} aria-label="Перемкнути тему">
      {theme === 'dark' ? '☀️ Світла' : '🌙 Темна'}
    </Button>
  );
};