// Funksionet e validimit të formularëve (me shprehje të rregullta – Regular Expressions).

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

// Pranon p.sh. "+383 44 123 456" ose "069 123 4567"
export function isValidPhone(phone) {
  return /^\+?[0-9 ]{8,16}$/.test(phone.trim());
}

// Rregullat e fjalëkalimit (si në dizajnin "Fjalëkalimi i ri")
export function checkPassword(password) {
  return {
    length: password.length >= 8,
    number: /[0-9]/.test(password),
    uppercase: /[A-Z]/.test(password),
  };
}

export function isStrongPassword(password) {
  const rules = checkPassword(password);
  return rules.length && rules.number && rules.uppercase;
}

// Forca e fjalëkalimit: 0 = bosh, 1 = e dobët, 2 = mesatare, 3 = e fortë
export function passwordStrength(password) {
  if (!password) return { level: 0, label: '' };
  const passedRules = Object.values(checkPassword(password)).filter(Boolean).length;
  if (passedRules <= 1) return { level: 1, label: 'E dobët' };
  if (passedRules === 2) return { level: 2, label: 'Mesatare' };
  return { level: 3, label: 'E fortë' };
}
