import Icon from '../Icon/Icon';
import { checkPassword, passwordStrength } from '../../utils/validation';
import './PasswordField.css';

const RULES = [
  { key: 'length', label: 'Minimum 8 karaktere' },
  { key: 'number', label: 'Të paktën 1 numër' },
  { key: 'uppercase', label: 'Të paktën 1 shkronjë të madhe' },
];

// Tregon forcën e fjalëkalimit dhe cilat rregulla janë plotësuar
function PasswordStrength({ password }) {
  const rules = checkPassword(password);
  const strength = passwordStrength(password);

  return (
    <div className="password-strength">
      <div className="password-strength__bars">
        {[1, 2, 3].map((level) => (
          <span key={level} className={level <= strength.level ? `password-strength__bar--${strength.level}` : ''} />
        ))}
      </div>
      {strength.label && (
        <p className="password-strength__label">
          Forca: <strong className={`password-strength__text--${strength.level}`}>{strength.label}</strong>
        </p>
      )}
      <ul className="password-strength__rules">
        {RULES.map((rule) => (
          <li key={rule.key} className={rules[rule.key] ? 'password-strength__rule--ok' : ''}>
            <Icon name={rules[rule.key] ? 'check' : 'x'} size={14} strokeWidth={3} />
            {rule.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PasswordStrength;
