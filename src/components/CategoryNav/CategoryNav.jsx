import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon';
import { NAV_CATEGORIES, getCategoryLink } from '../../data/categories';
import './CategoryNav.css';

// Shiriti i kategorive poshtë header-it në faqen kryesore
function CategoryNav() {
  return (
    <nav className="category-nav" aria-label="Kategoritë">
      <div className="container category-nav__list">
        <Link to="/" className="category-nav__item category-nav__item--active">
          <Icon name="home" size={18} />
          Kryesore
        </Link>
        {NAV_CATEGORIES.map((category) => (
          <Link key={category.id} to={getCategoryLink(category)} className="category-nav__item">
            <Icon name={category.icon} size={18} />
            {category.shortName}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default CategoryNav;
