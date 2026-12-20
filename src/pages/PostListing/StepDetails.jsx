import { useRef, useState } from 'react';
import Icon from '../../components/Icon/Icon';
import FormField from '../../components/FormField/FormField';
import { getCategory } from '../../data/categories';
import { resizeImage } from '../../utils/image';

const MAX_PHOTOS = 6;
const TITLE_MAX = 80;

// Hapi 2: fotot, titulli, nënkategoria, marka dhe përshkrimi
function StepDetails({ form, errors, onChange, onInputChange, onAddImages }) {
  const fileInputRef = useRef(null); // referencë te <input type="file"> i fshehur
  const [isLoading, setIsLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [photoError, setPhotoError] = useState('');

  const category = getCategory(form.category);
  const freeSlots = MAX_PHOTOS - form.images.length;

  // Fotot e zgjedhura zvogëlohen (resizeImage) dhe shtohen te formulari
  async function addFiles(fileList) {
    const images = Array.from(fileList).filter((file) => file.type.startsWith('image/'));
    if (images.length === 0) {
      setPhotoError('Zgjidhni skedarë fotosh (JPG, PNG).');
      return;
    }
    setPhotoError(images.length > freeSlots ? `Mund të shtoni deri në ${MAX_PHOTOS} foto.` : '');

    setIsLoading(true);
    try {
      const dataUrls = await Promise.all(images.slice(0, freeSlots).map((file) => resizeImage(file)));
      onAddImages(dataUrls);
    } catch (error) {
      setPhotoError(error.message);
    }
    setIsLoading(false);
  }

  function handleFileChange(event) {
    addFiles(event.target.files);
    event.target.value = ''; // që e njëjta foto të mund të zgjidhet sërish
  }

  // Tërheqja e fotove me miun (drag & drop)
  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    if (freeSlots > 0) addFiles(event.dataTransfer.files);
  }

  function removeImage(indexToRemove) {
    onChange({ images: form.images.filter((_, index) => index !== indexToRemove) });
  }

  return (
    <>
      <h1 className="post-step__title">Foto & Detajet</h1>
      <p className="post-step__subtitle">Njoftimet me foto të qarta dhe përshkrim të plotë shiten më shpejt.</p>

      <FormField label={`Fotot (${form.images.length}/${MAX_PHOTOS})`} required error={errors.images || photoError} hint="Fotoja e parë do të jetë fotoja kryesore.">
        <div className="photo-grid">
          {form.images.map((image, index) => (
            <div className="photo-grid__item" key={index}>
              <img src={image} alt={`Foto ${index + 1}`} />
              {index === 0 && <span className="photo-grid__main">Kryesore</span>}
              <button type="button" className="photo-grid__remove" onClick={() => removeImage(index)} aria-label="Hiq foton">
                <Icon name="x" size={14} strokeWidth={3} />
              </button>
            </div>
          ))}

          {freeSlots > 0 && (
            <button
              type="button"
              className={`photo-grid__add ${isDragging ? 'photo-grid__add--dragging' : ''} ${errors.images ? 'photo-grid__add--error' : ''}`}
              onClick={() => fileInputRef.current.click()}
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              disabled={isLoading}
            >
              <Icon name="upload" size={24} />
              {isLoading ? 'Duke u ngarkuar...' : 'Shto foto'}
            </button>
          )}
        </div>
        <input ref={fileInputRef} type="file" accept="image/*" multiple hidden onChange={handleFileChange} />
      </FormField>

      <FormField label="Titulli" htmlFor="title" required error={errors.title} hint={`${form.title.length}/${TITLE_MAX} — p.sh. "iPhone 14 Pro 256GB, Space Black"`}>
        <input
          id="title"
          name="title"
          className={`form-input ${errors.title ? 'form-input--error' : ''}`}
          value={form.title}
          onChange={onInputChange}
          maxLength={TITLE_MAX}
          placeholder="Çfarë po shet?"
        />
      </FormField>

      <div className="form-row">
        <FormField label="Nënkategoria" htmlFor="subcategory" required error={errors.subcategory}>
          <select
            id="subcategory"
            name="subcategory"
            className={`form-input ${errors.subcategory ? 'form-input--error' : ''}`}
            value={form.subcategory}
            onChange={onInputChange}
          >
            <option value="">Zgjidhni...</option>
            {category.subcategories.map((subcategory) => (
              <option key={subcategory} value={subcategory}>
                {subcategory}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Marka" htmlFor="brand" hint="Opsionale">
          <input id="brand" name="brand" className="form-input" value={form.brand} onChange={onInputChange} placeholder="p.sh. Apple, BMW, IKEA" />
        </FormField>
      </div>

      <FormField label="Përshkrimi" htmlFor="description" required error={errors.description} hint={`${form.description.length} shkronja (të paktën 20)`}>
        <textarea
          id="description"
          name="description"
          className={`form-input ${errors.description ? 'form-input--error' : ''}`}
          value={form.description}
          onChange={onInputChange}
          rows={6}
          placeholder="Përshkruani gjendjen, karakteristikat, arsyen e shitjes..."
        />
      </FormField>
    </>
  );
}

export default StepDetails;
