import { Button } from '../shared/ui';
import './ServiceCard.css';

export function ServiceCard({ image, title, description, price, bullets, ctaLabel, onCta }) {
  return (
    <article className="service-card">
      <img className="service-card__photo" src={image} alt="" />
      <h3 className="service-card__title">{title}</h3>
      <div className="service-card__content">
        <p className="service-card__description">{description}</p>
        <p className="service-card__price">{price}</p>
        <ul className="service-card__list">
          {bullets.map((item) => (
            <li key={item} className="service-card__bullet">
              • {item}
            </li>
          ))}
        </ul>
      </div>
      <Button className="service-card__cta" onClick={onCta}>
        {ctaLabel}
      </Button>
    </article>
  );
}
