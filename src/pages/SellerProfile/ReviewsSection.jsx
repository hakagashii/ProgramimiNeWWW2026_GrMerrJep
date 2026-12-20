import Avatar from '../../components/Avatar/Avatar';
import StarRating from '../../components/StarRating/StarRating';
import ReviewForm from './ReviewForm';
import { formatDate } from '../../utils/format';

const STAR_LEVELS = [5, 4, 3, 2, 1];

// Skeda "Rishikimet": përmbledhja e vlerësimeve, formulari dhe lista e komenteve
function ReviewsSection({ stats, reviews, onAddReview }) {
  return (
    <div className="reviews">
      <aside className="card reviews__summary">
        <p className="reviews__average">{stats.average.toFixed(1)}</p>
        <StarRating rating={stats.average} size={20} />
        <p className="reviews__total">{stats.total} vlerësime</p>

        {/* Shiriti i çdo niveli: gjerësia = përqindja e vlerësimeve me aq yje */}
        <ul className="reviews__bars">
          {STAR_LEVELS.map((stars) => {
            const count = stats.breakdown[stars];
            const percent = stats.total > 0 ? (count / stats.total) * 100 : 0;
            return (
              <li key={stars}>
                <span>{stars} ★</span>
                <span className="reviews__bar">
                  <span style={{ width: `${percent}%` }} />
                </span>
                <span className="reviews__count">{count}</span>
              </li>
            );
          })}
        </ul>
      </aside>

      <div className="reviews__main">
        <ReviewForm onSubmit={onAddReview} />

        <ul className="reviews__list">
          {reviews.map((review) => (
            <li key={review.id} className="card review">
              <div className="review__header">
                <Avatar name={review.author} size={40} />
                <div>
                  <p className="review__author">{review.author}</p>
                  <p className="review__date">{formatDate(review.date)}</p>
                </div>
                <StarRating rating={review.rating} size={16} />
              </div>
              <p className="review__text">{review.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ReviewsSection;
