import { useEffect } from 'react';

// Thërret onClickOutside kur përdoruesi klikon jashtë elementit të ref-it.
// Përdoret për të mbyllur menutë që hapen (dropdown).
function useClickOutside(ref, onClickOutside) {
  useEffect(() => {
    function handleMouseDown(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        onClickOutside();
      }
    }
    document.addEventListener('mousedown', handleMouseDown);
    // Funksioni "cleanup": heqim event listener-in kur komponenti largohet
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [ref, onClickOutside]);
}

export default useClickOutside;
