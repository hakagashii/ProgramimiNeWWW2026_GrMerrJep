import { useState } from 'react';
import Icon from '../Icon/Icon';
import './PasswordField.css';

// Fushë fjalëkalimi me butonin 👁 për ta shfaqur / fshehur tekstin
function PasswordField({ id, name, value, onChange, placeholder, hasError = false, autoComplete = 'current-password' }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="password-field">
      <input
        id={id}
        name={name}
        className={`form-input ${hasError ? 'form-input--error' : ''}`}
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
      <button
        type="button"
        className="password-field__toggle"
        onClick={() => setVisible(!visible)}
        aria-label={visible ? 'Fshih fjalëkalimin' : 'Shfaq fjalëkalimin'}
      >
        <Icon name={visible ? 'eyeOff' : 'eye'} size={19} />
      </button>
    </div>
  );
}

export default PasswordField;
