import './PhotoGrid.css';

export function PhotoGrid({ items, columns = 3, label, style }) {
  return (
    <div className={`photo-grid photo-grid--${columns}`} role={label ? "group" : undefined} aria-label={label} style={style}>
      {items.map((src, index) => (
        <img key={index} className="photo-grid__item" src={src} alt="" />
      ))}
    </div>
  );
}
