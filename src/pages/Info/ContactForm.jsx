import { useState } from 'react';
import FormField from '../../components/FormField/FormField';
import Icon from '../../components/Icon/Icon';
import { isValidEmail } from '../../utils/validation';

const EMPTY_VALUES = { name: '', email: '', message: '' };

// Formulari i kontaktit (në faqen /info/kontakti)
function ContactForm() {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleInputChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};
    if (values.name.trim() === '') newErrors.name = 'Shkruani emrin.';
    if (!isValidEmail(values.email)) newErrors.email = 'Shkruani një email të vlefshëm.';
    if (values.message.trim().length < 10) newErrors.message = 'Mesazhi duhet të ketë të paktën 10 shkronja.';
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSent(true);
      setValues(EMPTY_VALUES);
    }
  }

  return (
    <form className="card contact-form" onSubmit={handleSubmit} noValidate>
      <h2>Na dërgoni një mesazh</h2>
      {sent && (
        <div className="alert alert--success">
          <Icon name="check" size={18} strokeWidth={2.5} /> Mesazhi u dërgua. Do t'ju përgjigjemi së shpejti!
        </div>
      )}
      <div className="form-row">
        <FormField label="Emri" htmlFor="contact-name" required error={errors.name}>
          <input id="contact-name" name="name" className={`form-input ${errors.name ? 'form-input--error' : ''}`} value={values.name} onChange={handleInputChange} />
        </FormField>
        <FormField label="Email" htmlFor="contact-email" required error={errors.email}>
          <input id="contact-email" name="email" type="email" className={`form-input ${errors.email ? 'form-input--error' : ''}`} value={values.email} onChange={handleInputChange} />
        </FormField>
      </div>
      <FormField label="Mesazhi" htmlFor="contact-message" required error={errors.message}>
        <textarea id="contact-message" name="message" rows={5} className={`form-input ${errors.message ? 'form-input--error' : ''}`} value={values.message} onChange={handleInputChange} />
      </FormField>
      <button type="submit" className="btn btn--primary">
        Dërgo Mesazhin
      </button>
    </form>
  );
}

export default ContactForm;
