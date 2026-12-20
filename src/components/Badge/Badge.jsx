import { getCondition } from '../../data/options';
import './Badge.css';

// Etiketa e vogël mbi foto: "PREMIUM", "I RI" (jeshile), "SI I RI" (portokalli).
// Kthen null (asgjë) kur njoftimi nuk ka etiketë.
function Badge({ listing, size = 'sm' }) {
  if (listing.premium) {
    return <span className={`badge badge--${size} badge--premium`}>Premium</span>;
  }

  const condition = getCondition(listing.condition);
  if (!condition || !condition.badge) return null;

  return <span className={`badge badge--${size} badge--${condition.badge}`}>{condition.label}</span>;
}

export default Badge;
