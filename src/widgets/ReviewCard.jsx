import './ReviewCard.css';

export function ReviewCard({ name, text, avatar, compact = false }) {
  return (
    <article className={`review-card${compact ? ' review-card--compact' : ''}`}>
      <div className="review-card__head">
        {avatar && <img className="review-card__avatar" src={avatar} alt="" />}
        <h3 className="review-card__name">{name}</h3>
      </div>
      {text && <p className="review-card__text">{text}</p>}
    </article>
  );
}
