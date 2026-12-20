import { Link } from 'react-router-dom';
import Icon from '../../components/Icon/Icon';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import { CATEGORIES, getCategoryLink } from '../../data/categories';
import { formatNumber } from '../../utils/format';
import './CategoryGrid.css';

// "Shfleto Kategoritë": një kartelë për çdo kategori, e krijuar me map()
function CategoryGrid() {
  return (
    <section className="category-grid">
      <div className="container">
        <SectionHeader title="Shfleto" highlight="Kategoritë" linkTo="/kerko" linkLabel="Të gjitha" />
        <ul className="category-grid__list">
          {CATEGORIES.map((category) => (
            <li key={category.id}>
              <Link to={getCategoryLink(category)} className="category-card">
                <span className="category-card__icon">
                  <Icon name={category.icon} size={24} strokeWidth={1.8} />
                </span>
                <span className="category-card__name">{category.name}</span>
                <span className="category-card__count">{formatNumber(category.count)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default CategoryGrid;
