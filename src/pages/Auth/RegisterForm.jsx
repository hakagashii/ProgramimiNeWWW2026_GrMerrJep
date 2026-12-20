import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import FormField from '../../components/FormField/FormField';
import PasswordField from '../../components/PasswordField/PasswordField';
import PasswordStrength from '../../components/PasswordField/PasswordStrength';
import Checkbox from '../../components/Checkbox/Checkbox';
import { isValidEmail, isValidPhone, isStrongPassword } from '../../utils/validation';

const EMPTY_VALUES = { name: '', email: '', phone: '', password: '', confirmPassword: '' };

// Formulari i regjistrimit me validim për çdo fushë
function RegisterForm() {
  const { register, emailExists } = useContext(AuthContext);
  const [values, setValues] = useState(EMPTY_VALUES);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [errors, setErrors] = useState({});

  function handleInputChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: '' });
  }

  function validate() {
    const newErrors = {};
    if (values.name.trim().length < 3) newErrors.name = 'Shkruani emrin dhe mbiemrin.';
    if (!isValidEmail(values.email)) newErrors.email = 'Shkruani një email të vlefshëm.';
    else if (emailExists(values.email)) newErrors.email = 'Ekziston tashmë një llogari me këtë email.';
    if (!isValidPhone(values.phone)) newErrors.phone = 'Shkruani një numër telefoni të vlefshëm, p.sh. +383 44 123 456.';
    if (!isStrongPassword(values.password)) newErrors.password = 'Fjalëkalimi nuk i plotëson rregullat më poshtë.';
    if (values.confirmPassword !== values.password) newErrors.confirmPassword = 'Fjalëkalimet nuk përputhen.';
    if (!acceptTerms) newErrors.terms = 'Duhet të pranoni kushtet e përdorimit.';
    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      register(values); // pas regjistrimit përdoruesi hyn automatikisht
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormField label="Emri dhe mbiemri" htmlFor="register-name" required error={errors.name}>
        <input id="register-name" name="name" className={`form-input ${errors.name ? 'form-input--error' : ''}`} value={values.name} onChange={handleInputChange} autoComplete="name" />
      </FormField>

      <div className="form-row">
        <FormField label="Email" htmlFor="register-email" required error={errors.email}>
          <input id="register-email" name="email" type="email" className={`form-input ${errors.email ? 'form-input--error' : ''}`} value={values.email} onChange={handleInputChange} autoComplete="email" />
        </FormField>
        <FormField label="Telefoni" htmlFor="register-phone" required error={errors.phone}>
          <input id="register-phone" name="phone" type="tel" className={`form-input ${errors.phone ? 'form-input--error' : ''}`} value={values.phone} onChange={handleInputChange} placeholder="+383 44 123 456" autoComplete="tel" />
        </FormField>
      </div>

      <FormField label="Fjalëkalimi" htmlFor="register-password" required error={errors.password}>
        <PasswordField id="register-password" name="password" value={values.password} onChange={handleInputChange} hasError={Boolean(errors.password)} autoComplete="new-password" />
        <PasswordStrength password={values.password} />
      </FormField>

      <FormField label="Konfirmo fjalëkalimin" htmlFor="register-confirm" required error={errors.confirmPassword}>
        <PasswordField id="register-confirm" name="confirmPassword" value={values.confirmPassword} onChange={handleInputChange} hasError={Boolean(errors.confirmPassword)} autoComplete="new-password" />
      </FormField>

      <div className="form-field">
        <Checkbox label="Pranoj kushtet e përdorimit dhe politikën e privatësisë" checked={acceptTerms} onChange={() => setAcceptTerms(!acceptTerms)} />
        {errors.terms && <p className="form-error">{errors.terms}</p>}
      </div>

      <button type="submit" className="btn btn--primary btn--block btn--lg">
        Krijo Llogarinë
      </button>
    </form>
  );
}

export default RegisterForm;
