# Vortex Performance — Frontend (Лабораторна робота №5)

Початок розробки вебдодатку **Vortex Performance** за власним дизайн-макетом з Лабораторної роботи №4.

## Живий сайт (Demo)
[Vortex Performance — Vercel] https://vortex-performance-three.vercel.app/

## Команда запуску
```bash
npm install
npm run dev
```

## Посилання на макет Figma
[Vortex Performance — Figma](https://www.figma.com/design/DdxlS020vU9A9t8kLFV7fm/Vortex-Perfomance--Copy-?node-id=0-1&t=5qCoxqyPA5qILf5T-1)

## Що зроблено
- Перенесено дизайн-токени (первинні, семантичні для Dark/Light тем, компонентні) у `src/styles/tokens.css`.
- Реалізовано перемикання теми через атрибут `data-theme` на кореневому елементі `<html>` (`ThemeToggle` у шапці).
- Створено базову бібліотеку UI-компонентів (`Button`, `Input`, `Modal` зі слотом `children`, `ThemeToggle`) з усіма інтерактивними станами (`default`, `hover`, `focus-visible`, `disabled`).
- Зверстано адаптивну шапку (`Header`) та перший екран (`Hero`) для `1440px` і `360px` без захардкоджених значень поза файлом токенів.

## Доказ відповідності (Макет vs Реалізація)
| Версія | Реалізація (React) |
| :--- | :--- |
| **Desktop (1440px)** | ![Desktop](./docs/desktop.png) |
| **Mobile (360px)** | ![Mobile](./docs/mobile.png) |

**Свідомі відхилення від макета:**
У шапку додано кнопку перемикання теми (`ThemeToggle`), якої не було на статичному фреймі макета, для швидкого тестування світлої та темної тем.