import Checkbox from '../../components/Checkbox/Checkbox';
import { getCategory } from '../../data/categories';
import { getCondition } from '../../data/options';
import { formatPrice } from '../../utils/format';

// Hapi 4: parapamja e njoftimit dhe pranimi i kushteve
function StepPublish({ form, errors, onChange, onEditStep }) {
  const category = getCategory(form.category);
  const condition = getCondition(form.condition);

  // Rreshtat e përmbledhjes; "step" tregon te cili hap kthehemi për ta ndryshuar
  const summary = [
    { label: 'Kategoria', value: `${category.shortName} › ${form.subcategory}`, step: 1 },
    { label: 'Fotot', value: `${form.images.length} foto`, step: 2 },
    { label: 'Marka', value: form.brand || '—', step: 2 },
    { label: 'Gjendja', value: condition ? condition.label : '—', step: 3 },
    { label: 'Çmimi', value: `${formatPrice(form.price)}${form.negotiable ? ' (i negociueshëm)' : ''}`, step: 3 },
    { label: 'Vendndodhja', value: form.area ? `${form.city}, ${form.area}` : form.city, step: 3 },
    { label: 'Telefoni', value: form.phone, step: 3 },
  ];

  return (
    <>
      <h1 className="post-step__title">Gati për publikim!</h1>
      <p className="post-step__subtitle">Kontrolloni si do të duket njoftimi juaj para se ta publikoni.</p>

      <div className="post-preview">
        <div className="post-preview__card">
          <img src={form.images[0]} alt={form.title} />
          <div className="post-preview__body">
            <p className="post-preview__price">{formatPrice(form.price)}</p>
            <h3>{form.title}</h3>
            <p className="post-preview__city">{form.city} · tani</p>
          </div>
        </div>

        <dl className="post-summary">
          {summary.map((row) => (
            <div className="post-summary__row" key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
              <button type="button" onClick={() => onEditStep(row.step)}>
                Ndrysho
              </button>
            </div>
          ))}
        </dl>
      </div>

      <div className="post-preview__description">
        <h3>Përshkrimi</h3>
        <p>{form.description}</p>
      </div>

      <div className="post-step__checkbox">
        <Checkbox
          label="Konfirmoj që informacioni është i saktë dhe pranoj kushtet e përdorimit të MerrJep."
          checked={form.terms}
          onChange={() => onChange({ terms: !form.terms })}
        />
        {errors.terms && <p className="form-error">{errors.terms}</p>}
      </div>
    </>
  );
}

export default StepPublish;
