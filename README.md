# VORTEX PERFORMANCE — сайт автосервісу

React + Vite верстка сайту за макетом Figma.

Макет: https://www.figma.com/design/DdxlS020vU9A9t8kLFV7fm/Vortex-Perfomance--Copy-?node-id=2009-73

## Запуск

```bash
npm install && npm run dev
```

Збірка: `npm run build`, перегляд збірки: `npm run preview`.

## Структура

- `src/styles/tokens.css` — змінні тем: первинні `--primitive-*` та семантичні `--color-*`, `--space-*`, `--radius-*`, типографіка. Темна тема — `html[data-theme="dark"]`, світла — `html[data-theme="light"]`.
- `src/styles/global.css` — базові стилі, скидання, типографічні класи.
- `src/shared/ui/` — спільні компоненти: `Button`, `Input`, `Modal`, `ThemeToggle`.
- `src/shared/site-context.js` — контекст навігації та відкриття модальних вікон.
- `src/widgets/` — секції сайту: `Header`, `MobileMenu`, `Footer`, `CtaBanner`, `SectionHeading`, `PhotoGrid`, `ReviewCard`, `PriceCard`, `CategoryTile`, `ServiceCard`.
- `src/pages/` — сторінки: `Home`, `Tuning`, `Tires`, `Exterior`, `Parts`.
- `src/modals/` — модальні вікна `Modal - Office`, `Modal - Login`, `Modal - Signup`, `Modal - Booking`.
- `src/assets/img/` — логотип і зображення з макета; `src/assets/images.js` — мапа зображень.

## Адаптив

Десктоп — від 768px (макет 1440px), мобільна версія — до 767px (макет 360px), включно з мобільним меню та нижньою кнопкою «Залишити заявку».
