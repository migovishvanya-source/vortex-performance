import './CategoryTile.css';

export function CategoryTile({ image, label }) {
  return (
    <a className="category-tile" href="#" onClick={(e) => e.preventDefault()}>
      <img className="category-tile__photo" src={image} alt="" />
      <span className="category-tile__label">{label}</span>
    </a>
  );
}
