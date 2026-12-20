import { useContext } from 'react';
import { MarketContext } from '../../context/MarketContext';
import Icon from '../Icon/Icon';
import './FavoriteButton.css';

// Butoni ♡ që ruan / heq njoftimin nga "Të ruajturat"
function FavoriteButton({ listingId, className = '' }) {
  const { isFavorite, toggleFavorite } = useContext(MarketContext);
  const active = isFavorite(listingId);

  return (
    <button
      type="button"
      className={`favorite-button ${active ? 'favorite-button--active' : ''} ${className}`}
      onClick={() => toggleFavorite(listingId)}
      aria-label={active ? 'Hiq nga të ruajturat' : 'Ruaj njoftimin'}
      aria-pressed={active}
    >
      <Icon name="heart" size={17} filled={active} strokeWidth={2.2} />
    </button>
  );
}

export default FavoriteButton;
