import Icon from '../Icon/Icon';
import './StarRating.css';

const STARS = [1, 2, 3, 4, 5];

// Shfaq 5 yje. Nëse jepet onChange, yjet bëhen butona për të zgjedhur vlerësimin.
function StarRating({ rating, size = 18, onChange }) {
  if (onChange) {
    return (
      <div className="star-rating star-rating--input" role="radiogroup" aria-label="Vlerësimi">
        {STARS.map((star) => (
          <button
            key={star}
            type="button"
            className={star <= rating ? 'star-rating__star--on' : ''}
            onClick={() => onChange(star)}
            aria-label={`${star} yje`}
            aria-checked={star === rating}
            role="radio"
          >
            <Icon name="star" size={size} filled={star <= rating} />
          </button>
        ))}
      </div>
    );
  }

  return (
    <span className="star-rating" aria-label={`${rating.toFixed(1)} nga 5 yje`}>
      {STARS.map((star) => (
        <Icon
          key={star}
          name="star"
          size={size}
          filled={star <= Math.round(rating)}
          className={star <= Math.round(rating) ? 'star-rating__star--on' : 'star-rating__star--off'}
        />
      ))}
    </span>
  );
}

export default StarRating;
