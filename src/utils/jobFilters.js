// Filtrimi dhe renditja e vendeve të punës.
import { normalizeText, timeAgo } from './format';

export const SALARY_MIN = 250;
export const SALARY_MAX = 4200;

export const EMPTY_JOB_FILTERS = {
  query: '',
  city: '',
  type: '',
  industries: [],
  experience: '',
  salaryMin: SALARY_MIN,
  salaryMax: SALARY_MAX,
};

export function filterJobs(jobs, filters) {
  const query = normalizeText(filters.query.trim());

  return jobs.filter((job) => {
    if (query && !normalizeText(`${job.title} ${job.company} ${job.skills.join(' ')}`).includes(query)) return false;
    if (filters.city && job.city !== filters.city) return false;
    if (filters.type && job.type !== filters.type) return false;
    if (filters.industries.length > 0 && !filters.industries.includes(job.industry)) return false;
    if (filters.experience && job.experience !== filters.experience) return false;
    // Paga e punës duhet të prekë intervalin e zgjedhur
    if (job.salaryMax < filters.salaryMin) return false;
    if (filters.salaryMax < SALARY_MAX && job.salaryMin > filters.salaryMax) return false;
    return true;
  });
}

export function sortJobs(jobs, sort) {
  const sorted = [...jobs];
  if (sort === 'te-rejat') sorted.sort((a, b) => b.postedAt - a.postedAt);
  if (sort === 'paga-larte') sorted.sort((a, b) => b.salaryMax - a.salaryMax);
  if (sort === 'paga-ulet') sorted.sort((a, b) => a.salaryMin - b.salaryMin);
  // Punët "Featured" shfaqen gjithmonë të parat
  return sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
}

// "1,250–1,700 €/muaj" ose teksti i veçantë p.sh. "500 € + komision"
export function formatSalary(job) {
  if (job.salaryText) return job.salaryText;
  return `${job.salaryMin.toLocaleString('en-US')}–${job.salaryMax.toLocaleString('en-US')} €/muaj`;
}

// Punët e postuara sot shfaqin "Sot", të tjerat "2 ditë", "1 javë"...
export function formatJobDate(postedAt) {
  const hours = (Date.now() - postedAt) / 3600000;
  return hours < 24 ? 'Sot' : timeAgo(postedAt);
}
