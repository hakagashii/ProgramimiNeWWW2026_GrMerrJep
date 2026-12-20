import { useContext, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import StarRating from '../../components/StarRating/StarRating';

const MIN_TEXT = 10;

// Formulari "Lini një vlerësim". Vetëm përdoruesit e kyçur mund të vlerësojnë.
function ReviewForm({ onSubmit }) {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  if (!user) {
    return (
      <div className="review-form review-form--login">
        <p>Keni blerë nga ky shitës?</p>
        <Link to="/hyr" state={{ from: location.pathname }} className="btn btn--outline btn--sm">
          Hyni për të lënë një vlerësim
        </Link>
      </div>
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (rating === 0) {
      setError('Zgjidhni numrin e yjeve.');
      return;
    }
    if (text.trim().length < MIN_TEXT) {
      setError(`Shkruani të paktën ${MIN_TEXT} shkronja.`);
      return;
    }
    onSubmit({ id: `u${Date.now()}`, author: user.name, date: new Date().toISOString(), rating, text: text.trim() });
    setRating(0);
    setText('');
    setError('');
    setSent(true);
  }

  return (
    <form className="review-form" onSubmit={handleSubmit} noValidate>
      <h3>Lini një vlerësim</h3>
      {sent && <div className="alert alert--success">Faleminderit! Vlerësimi juaj u publikua.</div>}
      <StarRating
        rating={rating}
        size={26}
        onChange={(stars) => {
          setRating(stars);
          setSent(false);
        }}
      />
      <textarea
        className="form-input"
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Si ishte përvoja juaj me këtë shitës?"
        aria-label="Komenti"
      />
      {error && <p className="form-error">{error}</p>}
      <button type="submit" className="btn btn--primary">
        Publiko Vlerësimin
      </button>
    </form>
  );
}

export default ReviewForm;
