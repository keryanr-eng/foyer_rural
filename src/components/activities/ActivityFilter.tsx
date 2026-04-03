import React from 'react';
import { categories } from '../../data/categories';
import './ActivityFilter.css';

interface ActivityFilterProps {
  activeCategory: string | null;
  onCategoryChange: (categoryId: string | null) => void;
}

const ActivityFilter: React.FC<ActivityFilterProps> = ({
  activeCategory,
  onCategoryChange,
}) => {
  return (
    <div className="activity-filter">
      <button
        className={`activity-filter__btn ${activeCategory === null ? 'activity-filter__btn--active' : ''}`}
        onClick={() => onCategoryChange(null)}
      >
        Toutes
      </button>
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        const style: React.CSSProperties = isActive
          ? { backgroundColor: cat.color, color: '#fff', borderColor: cat.color }
          : { color: cat.color, borderColor: cat.color };

        return (
          <button
            key={cat.id}
            className={`activity-filter__btn ${isActive ? 'activity-filter__btn--active' : ''}`}
            style={style}
            onClick={() => onCategoryChange(cat.id)}
          >
            {cat.name}
          </button>
        );
      })}
    </div>
  );
};

export default ActivityFilter;
