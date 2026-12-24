import { images } from '../assets/images';
import { Button } from '../shared/ui';
import { PhotoGrid, ReviewCard, CategoryTile, CtaBanner } from '../widgets';
import { useSite } from '../shared/site-context';
import './Pages.css';

const SERVICES = [
  { label: 'Чип-тюнінг Stage 1/2', image: images.tuningService1 },
  { label: 'Детейлінг та полірування', image: images.tuningService2 },
  { label: 'Ремонт вихлопних систем', image: images.tuningService3 },
  { label: 'Діагностика СТО', image: images.feature2 },
];

const REVIEWS = [
  {
    name: 'Петро Павлович',
    text: 'Робив чіп-тюнінг авто, справились за один день, роботою задоволений. Приріст по потужності відчутно +50 к.с. + 70 крутного.',
    avatar: images.avatar1,
  },
  {
    name: 'Тарас Володимирович',
    text: 'Поламалось AdBlue, заїхав до хлопців, відключили досить швидко. Ввечері залишив авто, на другий день після обіду забрав. Помилок нема, все працює.',
    avatar: images.avatar2,
  },
  {
    name: 'Валерія Іванівна',
    text: 'Чіпували мені машину, прийшлось декілька разів приїхати, щоб зробити так як я хотів. Катаюсь, результат супер. Дякую!',
    avatar: images.avatar3,
  },
  {
    name: 'Лариса Петрівна',
    text: 'Відключала сажовик та EGR + запропонували зробити чіп. Їзджу більше місяця, відчутно зменшився розхід пального. Рекомендую.',
    avatar: images.avatar4,
  },
];

export function Tuning() {
  const { navigate } = useSite();

  return (
    <main>
      <section className="page-hero">
        <img className="page-hero__photo" src={images.tuningHero} alt="" />
        <h1 className="type-section-title">ПРОФЕСІЙНИЙ ЧІП-ТЮНІНГ ТА ДІТЕЙЛІНГ В УЖГОРОДІ</h1>
        <p className="page-hero__body">
          Поєднуємо ювелірну точність дітейлінгу з професійним чип-тюнінгом: повертаємо авто салонний блиск, захищаємо кузов та
          розкриваємо справжній потенціал двигуна для абсолютного задоволення від кожної поїздки.
        </p>
        <Button onClick={() => navigate('exterior')}>Обрати послугу</Button>
      </section>

      <section className="section">
        <h2 className="type-section-title">Чому обирають нас</h2>
        <PhotoGrid
          items={[images.tuningWhy1, images.tuningWhy2, images.tuningWhy3]}
          label="Чому обирають нас"
          style={{ '--photo-h': '250px' }}
        />
      </section>

      <section className="section">
        <h2 className="type-section-title">Наші послуги</h2>
        <div className="cards-row cards-row--4">
          {SERVICES.map((service) => (
            <CategoryTile key={service.label} label={service.label} image={service.image} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="type-section-title">ПРИКЛАД РОБІТ</h2>
        <div className="media-caption-grid">
          <figure className="media-caption">
            <img className="media-caption__photo" src={images.tuningWorkChip} alt="" />
            <figcaption className="media-caption__label">Чип-тюнінг</figcaption>
          </figure>
          <figure className="media-caption">
            <img className="media-caption__photo" src={images.tuningWorkDetailing} alt="" />
            <figcaption className="media-caption__label">Дітейлінг</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <h2 className="type-section-title">ВІДГУКИ НАШИХ КЛІЄНТІВ</h2>
        <div className="cards-row cards-row--4">
          {REVIEWS.map((review) => (
            <ReviewCard key={review.name} {...review} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
