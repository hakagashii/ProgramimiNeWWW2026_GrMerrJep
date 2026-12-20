// Funksione të vogla për formatimin e tekstit që shfaqet në faqe.

// Koha kur u hap faqja. Të dhënat demo ruajnë "minutesAgo" (sa minuta më parë u postuan),
// kështu që koha e postimit llogaritet gjithmonë në lidhje me momentin e hapjes së faqes.
const PAGE_LOADED_AT = Date.now();

export function minutesAgoToTimestamp(minutesAgo) {
  return PAGE_LOADED_AT - minutesAgo * 60 * 1000;
}

// 1050 -> "1,050 €"
export function formatPrice(price) {
  return `${Number(price).toLocaleString('en-US')} €`;
}

// 138450 -> "138,450"
export function formatNumber(number) {
  return Number(number).toLocaleString('en-US');
}

// Sa kohë ka kaluar: "12 min", "3 orë", "2 ditë", "1 javë"
export function timeAgo(timestamp) {
  const minutes = Math.floor((Date.now() - timestamp) / 60000);
  if (minutes < 1) return 'tani';
  if (minutes < 60) return `${minutes} min`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} orë`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} ditë`;

  const weeks = Math.floor(days / 7);
  if (weeks < 5) return `${weeks} javë`;

  return `${Math.floor(days / 30)} muaj`;
}

// "2 orë më parë" (ose "Tani" nëse sapo u postua)
export function timeAgoLong(timestamp) {
  const ago = timeAgo(timestamp);
  return ago === 'tani' ? 'Tani' : `${ago} më parë`;
}

const MONTHS = ['Janar', 'Shkurt', 'Mars', 'Prill', 'Maj', 'Qershor', 'Korrik', 'Gusht', 'Shtator', 'Tetor', 'Nëntor', 'Dhjetor'];
const MONTHS_DEFINITE = ['Janari', 'Shkurti', 'Marsi', 'Prilli', 'Maji', 'Qershori', 'Korriku', 'Gushti', 'Shtatori', 'Tetori', 'Nëntori', 'Dhjetori'];

// "2019-01-12" -> "Janar 2019" (ose "Janari 2019" kur definite = true)
export function formatMonthYear(dateString, definite = false) {
  const date = new Date(dateString);
  const months = definite ? MONTHS_DEFINITE : MONTHS;
  return `${months[date.getMonth()]} ${date.getFullYear()}`;
}

// "2026-05-14" -> "14 Maj 2026"
export function formatDate(dateString) {
  const date = new Date(dateString);
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

// Ora e një mesazhi: "14:05"
export function formatTime(timestamp) {
  const date = new Date(timestamp);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

// "Artan Krasniqi" -> "AK"
export function getInitials(name) {
  return name
    .split(' ')
    .filter((word) => word !== '')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

// "artan.krasniqi@gmail.com" -> "artan.***@gmail.com"
export function maskEmail(email) {
  const [user, domain] = email.split('@');
  return `${user.slice(0, 6)}***@${domain}`;
}

// Heq shkronjat ë dhe ç që kërkimi "elektronike" të gjejë edhe "Elektronikë"
export function normalizeText(text) {
  return text.toLowerCase().replaceAll('ë', 'e').replaceAll('ç', 'c');
}
