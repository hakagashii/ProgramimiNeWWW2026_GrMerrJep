import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import useLocalStorage from '../../hooks/useLocalStorage';
import Icon from '../../components/Icon/Icon';
import { isValidEmail } from '../../utils/validation';
import { maskEmail } from '../../utils/format';

// Kartela "Aktivizo Alarmin e Punës": ruan email-in për njoftime për punë të reja.
// Alarmi ruhet në localStorage (në një aplikacion real serveri do të dërgonte email-et).
function JobAlertCard() {
  const { user } = useContext(AuthContext);
  const [alert, setAlert] = useLocalStorage('merrjep-job-alert', null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [email, setEmail] = useState(user ? user.email : '');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setError('Shkruani një email të vlefshëm.');
      return;
    }
    setAlert({ email: email.trim(), createdAt: Date.now() });
    setIsFormOpen(false);
    setError('');
  }

  return (
    <section className="job-alert">
      <Icon name="bell" size={22} filled />
      <h3>{alert ? 'Alarmi i punës është aktiv' : 'Aktivizo Alarmin e Punës'}</h3>

      {/* Tre gjendje: alarmi aktiv / formulari i hapur / butoni fillestar */}
      {alert && (
        <>
          <p className="job-alert__text">Do të njoftoheni në {maskEmail(alert.email)} për punë të reja.</p>
          <button type="button" className="job-alert__button" onClick={() => setAlert(null)}>
            Çaktivizo
          </button>
        </>
      )}

      {!alert && isFormOpen && (
        <form onSubmit={handleSubmit} noValidate>
          <input
            type="email"
            className="job-alert__input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email-i juaj"
            aria-label="Email-i"
            autoFocus
          />
          {error && <p className="job-alert__error">{error}</p>}
          <button type="submit" className="job-alert__button">
            Ruaj Alarmin
          </button>
        </form>
      )}

      {!alert && !isFormOpen && (
        <button type="button" className="job-alert__button" onClick={() => setIsFormOpen(true)}>
          Aktivizo Tani <Icon name="arrowRight" size={17} />
        </button>
      )}
    </section>
  );
}

export default JobAlertCard;
