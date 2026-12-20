import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import FormField from '../../components/FormField/FormField';
import PasswordField from '../../components/PasswordField/PasswordField';
import { isValidEmail } from '../../utils/validation';

const DEMO_ACCOUNT = { email: 'demo@merrjep.com', password: 'Demo1234' };

// Formulari i hyrjes. Pas hyrjes së suksesshme, LoginPage e dërgon përdoruesin përpara.
function LoginForm() {
  const { login } = useContext(AuthContext);
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState('');

  function handleInputChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: '' });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};
    if (!isValidEmail(values.email)) newErrors.email = 'Shkruani një email të vlefshëm.';
    if (values.password === '') newErrors.password = 'Shkruani fjalëkalimin.';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoginError(login(values.email, values.password)); // '' nëse hyrja pati sukses
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {loginError && <div className="alert alert--error">{loginError}</div>}

      <FormField label="Email" htmlFor="login-email" error={errors.email}>
        <input
          id="login-email"
          name="email"
          type="email"
          className={`form-input ${errors.email ? 'form-input--error' : ''}`}
          value={values.email}
          onChange={handleInputChange}
          placeholder="emri@shembull.com"
          autoComplete="email"
        />
      </FormField>

      <FormField label="Fjalëkalimi" htmlFor="login-password" error={errors.password}>
        <PasswordField id="login-password" name="password" value={values.password} onChange={handleInputChange} placeholder="••••••••" hasError={Boolean(errors.password)} />
      </FormField>

      <div className="auth-row">
        <Link to="/rivendos-fjalekalimin" className="auth-link">
          Keni harruar fjalëkalimin?
        </Link>
      </div>

      <button type="submit" className="btn btn--primary btn--block btn--lg">
        Hyr
      </button>

      <div className="auth-demo">
        <span>
          Llogari demo: <strong>{DEMO_ACCOUNT.email}</strong> / <strong>{DEMO_ACCOUNT.password}</strong>
        </span>
        <button type="button" className="auth-link" onClick={() => setValues(DEMO_ACCOUNT)}>
          Plotëso
        </button>
      </div>
    </form>
  );
}

export default LoginForm;
