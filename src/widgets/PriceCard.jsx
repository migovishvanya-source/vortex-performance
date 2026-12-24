import './PriceCard.css';

export function PriceCard({ title, price }) {
  return (
    <article className="price-card">
      <h3 className="price-card__title">{title}</h3>
      <p className="price-card__price">{price}</p>
    </article>
  );
}
