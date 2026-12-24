import { images } from '../assets/images';
import { useSite } from '../shared/site-context';
import './Footer.css';

const LINKS = [
  { label: 'Тюнінг/Дітейлінг', page: 'tuning' },
  { label: 'СТО/Шиномонтаж', page: 'tires' },
  { label: 'Зовнішній тюнінг/Автоелектрика', page: 'exterior' },
  { label: 'Продаж/Підбір автозапчастин', page: 'parts' },
];

export function Footer() {
  const { navigate } = useSite();

  return (
    <footer className="footer">
      <img className="footer__logo" src={images.logo} alt="Логотип VORTEX PERFORMANCE" />
      <div className="footer__col">
        <h2 className="footer__heading">Про нас</h2>
        <p className="footer__text">VORTEX PERFORMANCE — це сучасний автомобільний простір.</p>
      </div>
      <nav className="footer__col" aria-label="Послуги">
        <h2 className="footer__heading">Послуги</h2>
        {LINKS.map((link) => (
          <a
            key={link.page}
            className="footer__link"
            href={`#/${link.page}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(link.page);
            }}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <div className="footer__col">
        <h2 className="footer__heading">Час роботи</h2>
        <p className="footer__text">ПН-ПТ 9:00-18:00</p>
        <p className="footer__text">СБ-НД Вихідний</p>
      </div>
      <div className="footer__col">
        <h2 className="footer__heading">Контакти</h2>
        <p className="footer__text">+38 (068) 228-30-44</p>
        <p className="footer__text">+38 (096) 387-63-36</p>
        <p className="footer__text">Viber &amp; Telegram</p>
      </div>
    </footer>
  );
}
