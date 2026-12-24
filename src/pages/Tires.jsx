import { images } from '../assets/images';
import { PhotoGrid, PriceCard, ReviewCard, CtaBanner } from '../widgets';
import './Pages.css';

const PRICES = [
  { title: 'ЗНЯТТЯ/ВСТАНОВЛЕННЯ КОЛЕСА', price: 'ВІД 150 ГРИВЕНЬ' },
  { title: 'КОМПЛЕКСНЕ БАЛАНСУВАННЯ КОЛІС', price: 'ВІД 600 ГРИВЕНЬ' },
  { title: 'ДІАГНОСТИКА ПІДВІСКИ', price: 'ВІД 400 ГРИВЕНЬ' },
];

const REVIEWS = [
  {
    name: 'Віталій',
    avatar: images.tiresAvatar1,
    text: 'Приїхав на сезонний шиномонтаж: швидко перевзули R17, відбалансували всі колеса. Ціни приємні, персонал уважний.',
  },
  {
    name: 'Доменіка',
    avatar: images.tiresAvatar2,
    text: 'Зробила комплексне балансування коліс і діагностику підвіски. Знайшли причину стуку, все пояснили та виправили за один раз. Дякую!',
  },
  {
    name: 'Олександр',
    avatar: images.tiresAvatar3,
    text: 'Робив чіп-тюнінг авто, справились за один день, роботою задоволений. Приріст потужності відчутно +50 к.с.',
  },
  {
    name: 'Даніель',
    avatar: images.tiresAvatar4,
    text: 'Регулярно обслуговуюсь тут: заміна оливи та фільтрів зайняла менше години. Робота якісна, нічого зайвого не нав’язують.',
  },
];

export function Tires() {
  return (
    <main>
      <section className="page-hero page-hero--title-first">
        <h1 className="type-section-title">ПРОФЕСІЙНЕ СТО ТА СЕЗОННИЙ ШИНОМОНТАЖ</h1>
        <img className="page-hero__photo" src={images.tiresHero} alt="" />
      </section>

      <section className="section">
        <h2 className="type-section-title">ОПИС ПОСЛУГ ЯКІ МИ НАДАЄМО</h2>
        <PhotoGrid items={[images.tires1, images.tires2, images.tires3, images.tires4]} columns={4} label="Опис послуг" />
      </section>

      <section className="section">
        <h2 className="type-section-title">ЦІНИ НА НАШІ ПОСЛУГИ</h2>
        <div className="cards-row cards-row--3">
          {PRICES.map((item) => (
            <PriceCard key={item.title} title={item.title} price={item.price} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="type-section-title">НАШІ ЗАДОВОЛЕНІ КЛІЄНТИ</h2>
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
