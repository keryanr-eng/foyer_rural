import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';
import { categoryImages } from '../../data/images';
import './CategoryGrid.css';

export default function CategoryGrid() {
  return (
    <div className="category-grid">
      {categories.map((category) => (
        <Link
          key={category.id}
          to={`/activites?cat=${category.id}`}
          className="category-grid__link"
        >
          <div className="category-grid__card">
            <div className="category-grid__image-wrap">
              <img
                src={categoryImages[category.id]}
                alt={category.name}
                className="category-grid__image"
                loading="lazy"
              />
              <div
                className="category-grid__image-overlay"
                style={{ backgroundColor: category.color }}
              />
            </div>
            <div className="category-grid__body">
              <span className="category-grid__icon">{category.icon}</span>
              <h3 className="category-grid__name">{category.name}</h3>
              <p className="category-grid__description">{category.description}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
