import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import AuthLayout from './AuthLayout';
import CodeInput from './CodeInput';
import FormField from '../../components/FormField/FormField';
import PasswordField from '../../components/PasswordField/PasswordField';
import PasswordStrength from '../../components/PasswordField/PasswordStrength';
import Icon from '../../components/Icon/Icon';
import { isValidEmail, isStrongPassword } from '../../utils/validation';
import { maskEmail } from '../../utils/format';
import './ForgotPasswordPage.css';

const STEPS = ['Emaili', 'Verifikimi', 'Fjalëkalimi i ri'];
const RESEND_SECONDS = 60;
const EMPTY_CODE = ['', '', '', '', '', ''];

// Krijon një kod të rastësishëm me 6 shifra, p.sh. "482913"
function generateCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

// Rivendosja e fjalëkalimit në 3 hapa: email -> kodi i verifikimit -> fjalëkalimi i ri.
// Meqë nuk kemi server për të dërguar email, kodi shfaqet në faqe si "kod demo".
function ForgotPasswordPage() {
  const { emailExists, resetPassword } = useContext(AuthContext);
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [digits, setDigits] = useState(EMPTY_CODE);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [passwords, setPasswords] = useState({ password: '', confirmPassword: '' });
  const [error, setError] = useState('');

  // Numëruesi mbrapsht për "Ridërgo kodin": çdo herë që ndryshon secondsLeft,
  // pas 1 sekonde e ulim me 1 (derisa të arrijë 0)
  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const timer = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
    return () => clearTimeout(timer); // cleanup: anulojmë kohëmatësin nëse faqja mbyllet
  }, [secondsLeft]);

  function sendCode() {
    setCode(generateCode());
    setDigits(EMPTY_CODE);
    setSecondsLeft(RESEND_SECONDS);
    setError('');
  }

  function handleEmailSubmit(event) {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setError('Shkruani një email të vlefshëm.');
    } else if (!emailExists(email)) {
      setError('Nuk ekziston asnjë llogari me këtë email.');
    } else {
      sendCode();
      setStep(2);
    }
  }

  function handleCodeSubmit(event) {
    event.preventDefault();
    const enteredCode = digits.join('');
    if (enteredCode.length < 6) {
      setError('Shkruani të 6 shifrat e kodit.');
    } else if (enteredCode !== code) {
      setError('Kodi është i pasaktë. Provoni sërish.');
    } else {
      setError('');
      setStep(3);
    }
  }

  function handlePasswordChange(event) {
    const { name, value } = event.target;
    setPasswords({ ...passwords, [name]: value });
  }

  function handlePasswordSubmit(event) {
    event.preventDefault();
    if (!isStrongPassword(passwords.password)) {
      setError('Fjalëkalimi nuk i plotëson rregullat.');
    } else if (passwords.password !== passwords.confirmPassword) {
      setError('Fjalëkalimet nuk përputhen.');
    } else {
      resetPassword(email, passwords.password);
      navigate('/hyr', { state: { message: 'Fjalëkalimi u ndryshua. Hyni me fjalëkalimin e ri.' } });
    }
  }

  return (
    <AuthLayout>
      <ol className="reset-steps">
        {STEPS.map((label, index) => (
          <li key={label} className={index + 1 <= step ? 'reset-steps__step--active' : ''}>
            <span>{index + 1 < step ? <Icon name="check" size={13} strokeWidth={3} /> : index + 1}</span>
            {label}
          </li>
        ))}
      </ol>

      {step === 1 && (
        <form onSubmit={handleEmailSubmit} noValidate>
          <h1 className="auth-title">Keni harruar fjalëkalimin?</h1>
          <p className="auth-subtitle">Shkruani email-in e llogarisë dhe do t'ju dërgojmë një kod verifikimi.</p>
          <FormField label="Email" htmlFor="reset-email" error={error}>
            <input
              id="reset-email"
              type="email"
              className={`form-input ${error ? 'form-input--error' : ''}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="emri@shembull.com"
              autoFocus
            />
          </FormField>
          <button type="submit" className="btn btn--primary btn--block btn--lg">
            Dërgo Kodin
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleCodeSubmit} noValidate>
          <h1 className="auth-title">Verifikoni email-in</h1>
          <p className="auth-subtitle">
            Kemi dërguar një kod 6-shifror te <strong>{maskEmail(email)}</strong>.
          </p>
          <div className="alert alert--info">
            <Icon name="mail" size={17} /> Kodi demo (pa server email-i): <strong>{code}</strong>
          </div>
          <CodeInput digits={digits} onChange={setDigits} hasError={Boolean(error)} />
          {error && <p className="form-error reset-error">{error}</p>}
          <button type="submit" className="btn btn--primary btn--block btn--lg">
            Verifiko
          </button>
          <p className="auth-footer-text">
            {secondsLeft > 0 ? (
              `Mund ta ridërgoni kodin pas ${secondsLeft} sekondash`
            ) : (
              <>
                Nuk e morët kodin?{' '}
                <button type="button" onClick={sendCode}>
                  Ridërgo kodin
                </button>
              </>
            )}
          </p>
        </form>
      )}

      {step === 3 && (
        <form onSubmit={handlePasswordSubmit} noValidate>
          <h1 className="auth-title">Fjalëkalimi i ri</h1>
          <p className="auth-subtitle">Zgjidhni një fjalëkalim të fortë që nuk e keni përdorur më parë.</p>
          <FormField label="Fjalëkalimi i ri" htmlFor="new-password">
            <PasswordField id="new-password" name="password" value={passwords.password} onChange={handlePasswordChange} autoComplete="new-password" />
            <PasswordStrength password={passwords.password} />
          </FormField>
          <FormField label="Konfirmo fjalëkalimin" htmlFor="confirm-password" error={error}>
            <PasswordField id="confirm-password" name="confirmPassword" value={passwords.confirmPassword} onChange={handlePasswordChange} hasError={Boolean(error)} autoComplete="new-password" />
          </FormField>
          <button type="submit" className="btn btn--primary btn--block btn--lg">
            Ruaj Fjalëkalimin
          </button>
        </form>
      )}

      <p className="auth-footer-text">
        <Link to="/hyr">← Kthehu te hyrja</Link>
      </p>
    </AuthLayout>
  );
}

export default ForgotPasswordPage;
