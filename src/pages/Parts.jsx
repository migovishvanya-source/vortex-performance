import { useState } from 'react';
import { images } from '../assets/images';
import { Input, Button } from '../shared/ui';
import { CategoryTile, CtaBanner } from '../widgets';
import { useSite } from '../shared/site-context';
import './Pages.css';

const CATEGORIES = [
  { label: 'МОТОРНІ ОЛИВИ', image: images.partOil },
  { label: 'АКУМУЛЯТОРИ', image: images.partBattery },
  { label: 'ГАЛЬМІВНІ СИСТЕМИ ТА КОМПЛЕКТУЮЧІ', image: images.partBrakes },
  { label: 'ФІЛЬТРИ', image: images.partFilters },
  { label: 'СВІЧКИ', image: images.partPlugs },
];

const BRANDS = [
  { label: 'BOSCH', image: images.brandBosch },
  { label: 'MANN', image: images.brandMann },
  { label: 'MOTUL', image: images.brandMotul },
  { label: 'TA-TA', image: images.brandTata },
];

export function Parts() {
  const { openModal } = useSite();
  const [query, setQuery] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    openModal('booking');
  };

  return (
    <main>
      <section className="section">
        <h1 className="type-section-title">ПІДБІР ТА ПРОДАЖ АВТОЗАПЧАСТИН</h1>
        <form className="search-row" onSubmit={handleSubmit}>
          <Input
            label="VIN-код або артикул"
            name="query"
            placeholder="Введіть VIN-код або артикул"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <Button type="submit">Знайти</Button>
        </form>
      </section>

      <section className="section">
        <div className="cards-row cards-row--3">
          {CATEGORIES.map((item) => (
            <CategoryTile key={item.label} label={item.label} image={item.image} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="cards-row cards-row--4">
          {BRANDS.map((item) => (
            <CategoryTile key={item.label} label={item.label} image={item.image} />
          ))}
        </div>
      </section>

      <section className="promo-wrap">
        <div className="promo">
          <p className="promo__text">ЗНИЖКА -10% НА ПЕРШЕ ЗАМОВЛЕННЯ ЗАПЧАСТИН ЧЕРЕЗ САЙТ</p>
          <Button onClick={() => openModal('booking')}>ЗАМОВИТИ</Button>
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
