import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { MarketContext } from '../../context/MarketContext';
import Logo from '../../components/Logo/Logo';
import Icon from '../../components/Icon/Icon';
import Stepper from './Stepper';
import StepCategory from './StepCategory';
import StepDetails from './StepDetails';
import StepPrice, { CATEGORIES_WITHOUT_CONDITION } from './StepPrice';
import StepPublish from './StepPublish';
import { getCategory } from '../../data/categories';
import { getCondition } from '../../data/options';
import { isValidPhone } from '../../utils/validation';
import './PostListingPage.css';

const STEPS = ['Kategoria', 'Foto & Detajet', 'Gjendja & Çmimi', 'Publiko'];

const EMPTY_FORM = {
  category: '',
  subcategory: '',
  images: [],
  title: '',
  brand: '',
  description: '',
  condition: '',
  price: '',
  negotiable: false,
  city: '',
  area: '',
  phone: '',
  terms: false,
};

// Kontrollon fushat e një hapi dhe kthen objektin e gabimeve ({} = s'ka gabime)
function validateStep(step, form) {
  const errors = {};
  if (step === 1 && !form.category) {
    errors.category = 'Zgjidhni një kategori për të vazhduar.';
  }
  if (step === 2) {
    if (form.images.length === 0) errors.images = 'Shtoni të paktën një foto.';
    if (form.title.trim().length < 10) errors.title = 'Titulli duhet të ketë të paktën 10 shkronja.';
    if (!form.subcategory) errors.subcategory = 'Zgjidhni nënkategorinë.';
    if (form.description.trim().length < 20) errors.description = 'Përshkrimi duhet të ketë të paktën 20 shkronja.';
  }
  if (step === 3) {
    if (!form.condition && !CATEGORIES_WITHOUT_CONDITION.includes(form.category)) {
      errors.condition = 'Zgjidhni gjendjen e artikullit.';
    }
    if (!(Number(form.price) > 0)) errors.price = 'Shkruani një çmim më të madh se 0.';
    if (!form.city) errors.city = 'Zgjidhni qytetin.';
    if (!isValidPhone(form.phone)) errors.phone = 'Shkruani një numër telefoni të vlefshëm.';
  }
  if (step === 4 && !form.terms) {
    errors.terms = 'Duhet të konfirmoni kushtet për të publikuar.';
  }
  return errors;
}

// Krijon objektin e njoftimit të ri nga të dhënat e formularit
function createListing(form, user) {
  const category = getCategory(form.category);
  const condition = getCondition(form.condition);

  return {
    id: `u${Date.now()}`, // id unike nga koha aktuale
    title: form.title.trim(),
    price: Number(form.price),
    negotiable: form.negotiable,
    category: form.category,
    subcategory: form.subcategory,
    brand: form.brand.trim(),
    model: '',
    condition: form.condition,
    city: form.city,
    area: form.area.trim(),
    postedAt: Date.now(),
    views: 0,
    inStock: true, // njoftimi i ri është i disponueshëm; pronari mund ta ndryshojë te faqja e njoftimit
    rating: 0, // ende pa vlerësime
    ratingCount: 0,
    images: form.images,
    description: form.description.trim(),
    // Rreshtat pa vlerë (p.sh. marka bosh) hiqen me filter()
    details: [
      { label: 'Kategoria', value: category.shortName },
      { label: 'Nënkategoria', value: form.subcategory },
      { label: 'Marka', value: form.brand.trim() },
      { label: 'Gjendja', value: condition ? condition.label : '' },
      { label: 'Çmimi', value: form.negotiable ? 'I negociueshëm' : 'Fiks' },
      { label: 'Qyteti', value: form.city },
    ].filter((detail) => detail.value),
    ownerEmail: user.email,
    // Njoftimet e përdoruesit ruajnë të dhënat e shitësit brenda tyre
    seller: {
      id: 'user',
      name: user.name,
      phone: form.phone.trim(),
      type: 'privat',
      verified: false,
      city: form.city,
      memberSince: user.memberSince,
    },
  };
}

function PostListingPage() {
  const { user } = useContext(AuthContext);
  const { addListing } = useContext(MarketContext);
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  // Qyteti dhe telefoni plotësohen paraprakisht nga profili i përdoruesit
  const [form, setForm] = useState({ ...EMPTY_FORM, city: user.city || '', phone: user.phone || '' });
  const [errors, setErrors] = useState({});

  // Ndryshon fushat e formularit dhe heq gabimet e tyre
  function updateForm(changes) {
    setForm({ ...form, ...changes });
    const remainingErrors = { ...errors };
    Object.keys(changes).forEach((field) => delete remainingErrors[field]);
    setErrors(remainingErrors);
  }

  // Për input-et e kontrolluara (si handleInputChange te libri)
  function handleInputChange(event) {
    const { name, value } = event.target;
    updateForm({ [name]: value });
  }

  // Fotot shtohen pas një pritjeje (async), ndaj përdorim formën prev => ...
  function addImages(newImages) {
    setForm((prev) => ({ ...prev, images: [...prev.images, ...newImages] }));
    setErrors((prev) => ({ ...prev, images: undefined }));
  }

  function goToStep(number) {
    setStep(number);
    setErrors({});
    window.scrollTo({ top: 0 });
  }

  function handleNext() {
    const stepErrors = validateStep(step, form);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) return;

    if (step < STEPS.length) {
      goToStep(step + 1);
    } else {
      const listing = createListing(form, user);
      addListing(listing);
      // state: faqja e njoftimit shfaq mesazhin "u publikua me sukses"
      navigate(`/njoftim/${listing.id}`, { state: { published: true } });
    }
  }

  function handleCancel() {
    const hasChanges = form.category || form.title || form.images.length > 0;
    if (!hasChanges || window.confirm('Të dhënat që keni plotësuar do të humbasin. Doni të dilni?')) {
      navigate('/');
    }
  }

  return (
    <div className="post-page">
      <header className="post-header">
        <div className="post-header__inner">
          <Logo />
          <span className="post-header__title">Posto Njoftim</span>
          <button type="button" className="post-header__cancel" onClick={handleCancel}>
            Anulo
          </button>
        </div>
        <Stepper steps={STEPS} currentStep={step} onStepClick={goToStep} />
      </header>

      <main className="post-page__main">
        <div className="card post-step">
          {step === 1 && <StepCategory form={form} errors={errors} onChange={updateForm} />}
          {step === 2 && (
            <StepDetails form={form} errors={errors} onChange={updateForm} onInputChange={handleInputChange} onAddImages={addImages} />
          )}
          {step === 3 && <StepPrice form={form} errors={errors} onChange={updateForm} onInputChange={handleInputChange} />}
          {step === 4 && <StepPublish form={form} errors={errors} onChange={updateForm} onEditStep={goToStep} />}
        </div>
      </main>

      <footer className="post-footer">
        <div className="post-footer__inner">
          {step > 1 && (
            <button type="button" className="btn btn--outline post-footer__back" onClick={() => goToStep(step - 1)}>
              <Icon name="arrowLeft" size={18} /> Kthehu
            </button>
          )}
          <button type="button" className="btn btn--primary post-footer__next" onClick={handleNext}>
            {step < STEPS.length ? (
              <>
                Tjetër <Icon name="arrowRight" size={18} />
              </>
            ) : (
              <>
                <Icon name="check" size={18} strokeWidth={2.5} /> Publiko Njoftimin
              </>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
}

export default PostListingPage;
