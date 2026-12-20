import FormField from '../../components/FormField/FormField';
import Checkbox from '../../components/Checkbox/Checkbox';
import CitySelect from '../../components/CitySelect/CitySelect';
import { CONDITIONS } from '../../data/options';

// Kategoritë ku "gjendja" (e re / e përdorur) nuk ka kuptim
export const CATEGORIES_WITHOUT_CONDITION = ['kafshe', 'sherbime'];

// Hapi 3: gjendja, çmimi dhe kontakti
function StepPrice({ form, errors, onChange, onInputChange }) {
  const showCondition = !CATEGORIES_WITHOUT_CONDITION.includes(form.category);

  return (
    <>
      <h1 className="post-step__title">Gjendja & Çmimi</h1>
      <p className="post-step__subtitle">Një çmim i drejtë dhe të dhëna të sakta kontakti tërheqin më shumë blerës.</p>

      {showCondition && (
        <FormField label="Gjendja" required error={errors.condition}>
          <div className="post-step__pills" role="radiogroup" aria-label="Gjendja">
            {CONDITIONS.map((condition) => (
              <button
                type="button"
                key={condition.id}
                role="radio"
                aria-checked={form.condition === condition.id}
                className={`pill pill--large ${form.condition === condition.id ? 'pill--active' : ''}`}
                onClick={() => onChange({ condition: condition.id })}
              >
                {condition.label}
              </button>
            ))}
          </div>
        </FormField>
      )}

      <FormField label="Çmimi (€)" htmlFor="price" required error={errors.price}>
        <div className="price-field">
          <input
            id="price"
            name="price"
            type="number"
            min="1"
            className={`form-input ${errors.price ? 'form-input--error' : ''}`}
            value={form.price}
            onChange={onInputChange}
            placeholder="0"
          />
          <span className="price-field__currency">€</span>
        </div>
      </FormField>
      <div className="post-step__checkbox">
        <Checkbox label="Çmimi është i negociueshëm (pranoj oferta)" checked={form.negotiable} onChange={() => onChange({ negotiable: !form.negotiable })} />
      </div>

      <div className="form-row">
        <FormField label="Qyteti" htmlFor="city" required error={errors.city}>
          <CitySelect id="city" value={form.city} onChange={(city) => onChange({ city })} hasError={Boolean(errors.city)} />
        </FormField>
        <FormField label="Lagjja / Zona" htmlFor="area" hint="Opsionale">
          <input id="area" name="area" className="form-input" value={form.area} onChange={onInputChange} placeholder="p.sh. Blloku" />
        </FormField>
      </div>

      <FormField label="Telefoni i kontaktit" htmlFor="phone" required error={errors.phone} hint="Shfaqet vetëm kur blerësi klikon “Telefono Shitësin”.">
        <input
          id="phone"
          name="phone"
          type="tel"
          className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
          value={form.phone}
          onChange={onInputChange}
          placeholder="+355 69 123 4567"
        />
      </FormField>
    </>
  );
}

export default StepPrice;
