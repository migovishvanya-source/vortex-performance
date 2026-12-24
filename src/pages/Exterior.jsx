import { useState } from 'react';
import { images } from '../assets/images';
import { Input, Button } from '../shared/ui';
import { PhotoGrid, ServiceCard, CtaBanner } from '../widgets';
import './Pages.css';

const CARDS = [
  {
    image: images.exteriorCard1,
    title: 'Комплексний зовнішній тюнінг та стайлінг',
    description:
      'Професійне встановлення аеродинамічних обвісів, антихром кузова, тонування оптики та обклеювання захисними й вініловими плівками. Індивідуальний дизайн під ваше авто.',
    price: 'Ціна від 15 000 грн',
    bullets: ['Обвіси та спойлери', 'Антихром кузова', 'Тонування оптики', 'Захисна поліуретанова плівка'],
    ctaLabel: 'Розрахувати вартість',
  },
  {
    image: images.exteriorCard2,
    title: 'Встановлення та ремонт автоелектроніки',
    description:
      "Комп'ютерна діагностика, встановлення автосигналізацій, парктроніків, камери заднього огляду, якісного автозвуку та LED-підсвітки.",
    price: 'Ціна від 2 500 грн',
    bullets: [
      "Комп'ютерна діагностика",
      'Сигналізації та захист від угону',
      'Контурне LED-освітлення (Ambient Light)',
      'Мультимедіа Android / CarPlay',
    ],
    ctaLabel: 'Записатися на діагностику',
  },
];

export function Exterior() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <main>
      <section className="section">
        <div className="cards-row cards-row--2 cards-row--gap-24">
          {CARDS.map((card) => (
            <ServiceCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="type-section-title">Наші роботи</h2>
        <PhotoGrid items={[images.exterior1, images.exterior2, images.exterior3]} style={{ '--photo-h': '260px' }} />
      </section>

      <section className="form-section">
        <h2 className="type-section-title">Залиште заявку на обслуговування</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <Input label="Ваше ім'я" name="name" placeholder="Ваше ім'я" required />
            <Input label="Номер телефону" name="phone" type="tel" placeholder="+38 (0__) ___-__-__" required />
            <Input
              label="Послуга"
              name="service"
              placeholder="Оберіть послугу (Тюнінг / Автоелектроніка)"
              required
            />
          </div>
        </form>
        <div>
          <Button type="submit" onClick={handleSubmit}>
            Надіслати заявку
          </Button>
        </div>
        {sent && <p className="page-hero__body">Дякуємо! Наш менеджер зв'яжеться з вами найближчим часом.</p>}
      </section>

      <CtaBanner />
    </main>
  );
}
