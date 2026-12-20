import { useState, useEffect } from 'react';
import Icon from '../../components/Icon/Icon';
import Badge from '../../components/Badge/Badge';
import Modal from '../../components/Modal/Modal';
import './Gallery.css';

const VISIBLE_THUMBNAILS = 4; // pas tyre shfaqet pllaka "+N"

// Galeria e fotove të njoftimit: foto kryesore, foto të vogla (thumbnails) dhe pamja e plotë (lightbox)
function Gallery({ listing }) {
  const { images, title } = listing;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const hasMany = images.length > 1;
  // Nëse ka më shumë se 5 foto, pllaka e 5-të tregon sa foto të tjera ka ("+2")
  const showMoreTile = images.length > VISIBLE_THUMBNAILS + 1;
  const thumbnails = showMoreTile ? images.slice(0, VISIBLE_THUMBNAILS) : images;

  // Operatori % e kthen indeksin në fillim pas fotos së fundit (dhe anasjelltas)
  function showPrevious() {
    setActiveIndex((activeIndex - 1 + images.length) % images.length);
  }

  function showNext() {
    setActiveIndex((activeIndex + 1) % images.length);
  }

  function openLightbox(index) {
    setActiveIndex(index);
    setIsLightboxOpen(true);
  }

  // Shigjetat e tastierës ndërrojnë fotot kur lightbox-i është i hapur
  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'ArrowLeft') setActiveIndex((index) => (index - 1 + images.length) % images.length);
      if (event.key === 'ArrowRight') setActiveIndex((index) => (index + 1) % images.length);
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, images.length]);

  const counter = `${activeIndex + 1} / ${images.length}`;

  return (
    <div className="gallery">
      <div className="gallery__main">
        <button type="button" className="gallery__image-button" onClick={() => openLightbox(activeIndex)} aria-label="Shiko foton në madhësi të plotë">
          <img src={images[activeIndex]} alt={`${title} – foto ${activeIndex + 1}`} />
        </button>

        <div className="gallery__badge">
          <Badge listing={listing} size="lg" />
        </div>

        {hasMany && (
          <>
            <button type="button" className="gallery__arrow gallery__arrow--left" onClick={showPrevious} aria-label="Foto e mëparshme">
              <Icon name="chevronLeft" size={22} />
            </button>
            <button type="button" className="gallery__arrow gallery__arrow--right" onClick={showNext} aria-label="Foto tjetër">
              <Icon name="chevronRight" size={22} />
            </button>
            <span className="gallery__counter">{counter}</span>
          </>
        )}
      </div>

      {hasMany && (
        <div className="gallery__thumbnails">
          {thumbnails.map((image, index) => (
            <button
              type="button"
              key={image}
              className={`gallery__thumbnail ${index === activeIndex ? 'gallery__thumbnail--active' : ''}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Shfaq foton ${index + 1}`}
            >
              <img src={image} alt="" />
            </button>
          ))}

          {showMoreTile && (
            <button type="button" className="gallery__thumbnail gallery__more" onClick={() => openLightbox(VISIBLE_THUMBNAILS)}>
              +{images.length - VISIBLE_THUMBNAILS}
            </button>
          )}
        </div>
      )}

      {isLightboxOpen && (
        <Modal title={title} variant="gallery" onClose={() => setIsLightboxOpen(false)}>
          <div className="lightbox">
            <img src={images[activeIndex]} alt={`${title} – foto ${activeIndex + 1}`} />
            {hasMany && (
              <>
                <button type="button" className="gallery__arrow gallery__arrow--left" onClick={showPrevious} aria-label="Foto e mëparshme">
                  <Icon name="chevronLeft" size={26} />
                </button>
                <button type="button" className="gallery__arrow gallery__arrow--right" onClick={showNext} aria-label="Foto tjetër">
                  <Icon name="chevronRight" size={26} />
                </button>
              </>
            )}
          </div>
          <p className="lightbox__counter">{counter}</p>
        </Modal>
      )}
    </div>
  );
}

export default Gallery;
