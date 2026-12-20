import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import Modal from '../../components/Modal/Modal';
import FormField from '../../components/FormField/FormField';
import Icon from '../../components/Icon/Icon';
import { isValidEmail, isValidPhone } from '../../utils/validation';

const ALLOWED_CV = /\.(pdf|docx?)$/i; // vetëm .pdf, .doc, .docx

// Dritarja e aplikimit për një punë (formular i kontrolluar me validim)
function ApplyModal({ job, onClose, onApplied }) {
  const { user } = useContext(AuthContext);
  const [values, setValues] = useState({
    name: user ? user.name : '',
    email: user ? user.email : '',
    phone: user ? user.phone : '',
    message: '',
  });
  const [cvName, setCvName] = useState('');
  const [errors, setErrors] = useState({});
  const [isSent, setIsSent] = useState(false);

  function handleInputChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
  }

  // Ruajmë vetëm emrin e skedarit (CV-ja nuk dërgohet realisht – s'kemi server)
  function handleFileChange(event) {
    const file = event.target.files[0];
    setCvName(file ? file.name : '');
  }

  function validate() {
    const newErrors = {};
    if (values.name.trim().length < 3) newErrors.name = 'Shkruani emrin dhe mbiemrin.';
    if (!isValidEmail(values.email)) newErrors.email = 'Shkruani një email të vlefshëm.';
    if (!isValidPhone(values.phone)) newErrors.phone = 'Shkruani një numër telefoni të vlefshëm.';
    if (!cvName) newErrors.cv = 'Ngarkoni CV-në tuaj.';
    else if (!ALLOWED_CV.test(cvName)) newErrors.cv = 'CV-ja duhet të jetë PDF ose Word (.doc, .docx).';
    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      onApplied(job.id);
      setIsSent(true);
    }
  }

  if (isSent) {
    return (
      <Modal title="Aplikimi u dërgua" onClose={onClose}>
        <div className="apply-success">
          <span className="apply-success__icon">
            <Icon name="check" size={30} strokeWidth={3} />
          </span>
          <p>
            Aplikimi juaj për <strong>{job.title}</strong> te <strong>{job.company}</strong> u dërgua me sukses. Kompania do t'ju
            kontaktojë në {values.email}.
          </p>
          <button type="button" className="btn btn--primary btn--block" onClick={onClose}>
            Në rregull
          </button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title={`Apliko: ${job.title}`} onClose={onClose}>
      <p className="apply-company">
        {job.company} · {job.city}
      </p>
      <form onSubmit={handleSubmit} noValidate>
        <FormField label="Emri i plotë" htmlFor="apply-name" required error={errors.name}>
          <input id="apply-name" name="name" className={`form-input ${errors.name ? 'form-input--error' : ''}`} value={values.name} onChange={handleInputChange} />
        </FormField>
        <div className="form-row">
          <FormField label="Email" htmlFor="apply-email" required error={errors.email}>
            <input id="apply-email" name="email" type="email" className={`form-input ${errors.email ? 'form-input--error' : ''}`} value={values.email} onChange={handleInputChange} />
          </FormField>
          <FormField label="Telefoni" htmlFor="apply-phone" required error={errors.phone}>
            <input id="apply-phone" name="phone" type="tel" className={`form-input ${errors.phone ? 'form-input--error' : ''}`} value={values.phone} onChange={handleInputChange} />
          </FormField>
        </div>
        <FormField label="CV (PDF ose Word)" htmlFor="apply-cv" required error={errors.cv} hint={cvName && `Zgjedhur: ${cvName}`}>
          <input id="apply-cv" type="file" accept=".pdf,.doc,.docx" className="form-input apply-file" onChange={handleFileChange} />
        </FormField>
        <FormField label="Letër motivuese" htmlFor="apply-message" hint="Opsionale">
          <textarea id="apply-message" name="message" className="form-input" rows={4} value={values.message} onChange={handleInputChange} placeholder="Pse jeni kandidati i duhur?" />
        </FormField>
        <button type="submit" className="btn btn--primary btn--block btn--lg">
          Dërgo Aplikimin
        </button>
      </form>
    </Modal>
  );
}

export default ApplyModal;
