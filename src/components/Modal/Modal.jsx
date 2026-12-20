import { useEffect } from 'react';
import Icon from '../Icon/Icon';
import './Modal.css';

// Dritare që hapet mbi faqen. Mbyllet me butonin ×, me Escape ose duke klikuar jashtë saj.
function Modal({ title, onClose, children, variant = 'default' }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden'; // faqja prapa nuk lëviz

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className={`modal modal--${variant}`} onClick={onClose}>
      {/* stopPropagation: klikimi brenda dritares të mos arrijë te sfondi (që e mbyll) */}
      <div className="modal__dialog" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={title}>
        <button type="button" className="modal__close" onClick={onClose} aria-label="Mbyll">
          <Icon name="x" size={22} />
        </button>
        {title && <h2 className="modal__title">{title}</h2>}
        {children}
      </div>
    </div>
  );
}

export default Modal;
