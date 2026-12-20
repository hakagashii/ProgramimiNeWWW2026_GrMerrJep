import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import FormField from '../../components/FormField/FormField';
import CitySelect from '../../components/CitySelect/CitySelect';
import Icon from '../../components/Icon/Icon';
import { isValidPhone } from '../../utils/validation';

// Skeda "Cilësimet": ndryshimi i të dhënave të profilit
function SettingsForm() {
  const { user, updateUser } = useContext(AuthContext);
  const [values, setValues] = useState({ name: user.name, phone: user.phone, city: user.city, bio: user.bio });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  function updateValues(changes) {
    setValues({ ...values, ...changes });
    setSaved(false);
  }

  function handleInputChange(event) {
    const { name, value } = event.target;
    updateValues({ [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};
    if (values.name.trim().length < 3) newErrors.name = 'Shkruani emrin dhe mbiemrin.';
    if (!isValidPhone(values.phone)) newErrors.phone = 'Shkruani një numër telefoni të vlefshëm.';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    updateUser({ ...values, name: values.name.trim(), bio: values.bio.trim() });
    setSaved(true);
  }

  return (
    <form className="card settings-form" onSubmit={handleSubmit} noValidate>
      <h2>Të dhënat e profilit</h2>
      {saved && (
        <div className="alert alert--success">
          <Icon name="check" size={18} strokeWidth={2.5} /> Ndryshimet u ruajtën.
        </div>
      )}

      <div className="form-row">
        <FormField label="Emri dhe mbiemri" htmlFor="settings-name" required error={errors.name}>
          <input id="settings-name" name="name" className={`form-input ${errors.name ? 'form-input--error' : ''}`} value={values.name} onChange={handleInputChange} />
        </FormField>
        <FormField label="Email" htmlFor="settings-email" hint="Email-i nuk mund të ndryshohet.">
          <input id="settings-email" className="form-input" value={user.email} disabled />
        </FormField>
      </div>

      <div className="form-row">
        <FormField label="Telefoni" htmlFor="settings-phone" required error={errors.phone}>
          <input id="settings-phone" name="phone" type="tel" className={`form-input ${errors.phone ? 'form-input--error' : ''}`} value={values.phone} onChange={handleInputChange} />
        </FormField>
        <FormField label="Qyteti" htmlFor="settings-city">
          <CitySelect id="settings-city" value={values.city} onChange={(city) => updateValues({ city })} />
        </FormField>
      </div>

      <FormField label="Rreth jush" htmlFor="settings-bio" hint={`${values.bio.length}/200`}>
        <textarea id="settings-bio" name="bio" className="form-input" rows={3} maxLength={200} value={values.bio} onChange={handleInputChange} placeholder="Disa fjalë për veten..." />
      </FormField>

      <button type="submit" className="btn btn--primary">
        Ruaj Ndryshimet
      </button>
    </form>
  );
}

export default SettingsForm;
