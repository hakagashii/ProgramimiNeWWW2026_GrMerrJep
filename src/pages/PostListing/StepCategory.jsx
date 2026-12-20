import { POST_CATEGORIES } from '../../data/categories';

// Hapi 1: zgjedhja e kategorisë
function StepCategory({ form, errors, onChange }) {
  function chooseCategory(categoryId) {
    // Kur ndryshon kategoria, nënkategoria e zgjedhur më parë nuk vlen më
    if (categoryId !== form.category) {
      onChange({ category: categoryId, subcategory: '' });
    }
  }

  return (
    <>
      <h1 className="post-step__title">Çfarë po shet?</h1>
      <p className="post-step__subtitle">Zgjidhni kategorinë — ndihmon blerësit të gjejnë njoftimin tuaj.</p>

      <div className="category-picker" role="radiogroup" aria-label="Kategoria">
        {POST_CATEGORIES.map((category) => (
          <button
            type="button"
            key={category.id}
            role="radio"
            aria-checked={form.category === category.id}
            className={`category-picker__item ${form.category === category.id ? 'category-picker__item--selected' : ''}`}
            onClick={() => chooseCategory(category.id)}
          >
            {/* Ngjyrat e secilës kategori vijnë nga të dhënat, prandaj i japim me style */}
            <span className="category-picker__letter" style={{ color: category.color, background: category.bg }}>
              {category.letter}
            </span>
            {category.postName || category.shortName}
          </button>
        ))}
      </div>

      {errors.category && <p className="form-error post-step__error">{errors.category}</p>}
    </>
  );
}

export default StepCategory;
