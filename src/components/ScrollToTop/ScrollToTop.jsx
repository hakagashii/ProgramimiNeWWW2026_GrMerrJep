import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Kur kalojmë në një faqe tjetër, faqja e re hapet nga lart (si te faqet e zakonshme HTML).
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // ky komponent nuk shfaq asgjë
}

export default ScrollToTop;
