import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { MarketContext } from '../../context/MarketContext';
import Logo from '../Logo/Logo';
import SearchBar from '../SearchBar/SearchBar';
import Icon from '../Icon/Icon';
import Avatar from '../Avatar/Avatar';
import './Header.css';

// Header-i i faqeve. search: "full" (me qytet), "compact" (vetëm tekst) ose "none" (pa kërkim)
function Header({ search = 'full', initialQuery = '', initialCity = '' }) {
  const { user } = useContext(AuthContext);
  const { favorites } = useContext(MarketContext);

  return (
    <header className="header">
      <div className={`header__inner header__inner--${search}`}>
        <Logo />

        {search !== 'none' && (
          <div className={`header__search header__search--${search}`}>
            <SearchBar
              variant={search === 'compact' ? 'compact' : 'header'}
              initialQuery={initialQuery}
              initialCity={initialCity}
            />
          </div>
        )}

        <nav className="header__actions" aria-label="Llogaria">
          <Link to="/llogaria?tab=ruajtura" className="header__icon-link" aria-label="Njoftimet e ruajtura">
            <Icon name="heart" size={22} />
            {favorites.length > 0 && <span className="header__badge">{favorites.length}</span>}
          </Link>

          {/* Renderim i kushtëzuar: nëse përdoruesi është i kyçur shfaqim emrin, përndryshe "Hyr" */}
          {user ? (
            <Link to="/llogaria" className="header__user">
              <Avatar name={user.name} size={32} />
              <span className="header__user-name">{user.name.split(' ')[0]}</span>
            </Link>
          ) : (
            <Link to="/hyr" className="header__login">
              Hyr
            </Link>
          )}

          <Link to="/posto" className="btn btn--primary btn--pill header__post">
            <Icon name="plus" size={18} strokeWidth={2.6} />
            <span>Posto Njoftim</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
