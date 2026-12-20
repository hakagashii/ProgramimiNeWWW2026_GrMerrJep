import { useState, useEffect } from 'react';

// Funksionon si useState, por vlera ruhet edhe në localStorage,
// kështu që nuk humbet kur faqja rifreskohet.
function useLocalStorage(key, initialValue) {
  // Funksioni brenda useState ekzekutohet vetëm herën e parë:
  // lexojmë vlerën e ruajtur (nëse ka) ose përdorim vlerën fillestare.
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Sa herë që vlera ndryshon, e ruajmë në localStorage si tekst JSON
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Nuk u ruajt "${key}" në localStorage:`, error);
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
