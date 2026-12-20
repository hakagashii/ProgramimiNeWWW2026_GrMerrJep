import { useState } from 'react';
import useFetch from '../../hooks/useFetch';
import useLocalStorage from '../../hooks/useLocalStorage';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';
import Pagination from '../../components/Pagination/Pagination';
import JobsHero from './JobsHero';
import JobFilterBar from './JobFilterBar';
import JobFilters from './JobFilters';
import JobAlertCard from './JobAlertCard';
import JobCard from './JobCard';
import ApplyModal from './ApplyModal';
import { INDUSTRIES, JOB_TYPES } from '../../data/options';
import { EMPTY_JOB_FILTERS, filterJobs, sortJobs } from '../../utils/jobFilters';
import { countBy } from '../../utils/listingFilters';
import { minutesAgoToTimestamp, formatNumber } from '../../utils/format';
import './JobsPage.css';

const JOBS_PER_PAGE = 6;

function JobsPage() {
  const { data, loading, error } = useFetch('/api/jobs.json');
  const [filters, setFilters] = useState(EMPTY_JOB_FILTERS);
  const [sort, setSort] = useState('te-rejat');
  const [page, setPage] = useState(1);
  const [applyingJob, setApplyingJob] = useState(null); // puna për të cilën është hapur dritarja e aplikimit
  const [savedJobs, setSavedJobs] = useLocalStorage('merrjep-saved-jobs', []);
  const [appliedJobs, setAppliedJobs] = useLocalStorage('merrjep-applied-jobs', []);

  // "minutesAgo" -> datë reale (si te njoftimet)
  const jobs = (data || []).map((job) => ({ ...job, postedAt: minutesAgoToTimestamp(job.minutesAgo) }));

  // Çdo ndryshim filtri e kthen listën në faqen e parë
  function updateFilters(changes) {
    setFilters({ ...filters, ...changes });
    setPage(1);
  }

  function resetFilters() {
    setFilters({ ...EMPTY_JOB_FILTERS, query: filters.query, city: filters.city });
    setPage(1);
  }

  function toggleSave(jobId) {
    setSavedJobs(savedJobs.includes(jobId) ? savedJobs.filter((id) => id !== jobId) : [...savedJobs, jobId]);
  }

  function changePage(newPage) {
    setPage(newPage);
    document.getElementById('jobs-results').scrollIntoView({ behavior: 'smooth' });
  }

  const results = sortJobs(filterJobs(jobs, filters), sort);
  const totalPages = Math.ceil(results.length / JOBS_PER_PAGE);
  const pageJobs = results.slice((page - 1) * JOBS_PER_PAGE, page * JOBS_PER_PAGE);

  // Numrat e hero-s llogariten nga të dhënat (Set mban vetëm vlerat unike)
  const companyCount = new Set(jobs.map((job) => job.company)).size;
  const todayCount = jobs.filter((job) => job.minutesAgo < 24 * 60).length;
  const heroStats = [`${formatNumber(jobs.length)} Vende Punë`, `${companyCount} Kompani`, `${todayCount} Punë Sot`];

  // Teksti pas numrit të rezultateve, p.sh. "IT & Teknologji · Full-time"
  const industryText =
    filters.industries.length > 0
      ? INDUSTRIES.filter((industry) => filters.industries.includes(industry.id))
          .map((industry) => industry.label)
          .join(', ')
      : 'Të gjitha industritë';
  const type = JOB_TYPES.find((jobType) => jobType.id === filters.type);
  const typeText = type ? type.label : 'Të gjitha';

  function renderJobs() {
    if (loading) return <Loader />;
    if (error) return <EmptyState icon="briefcase" title="Punët nuk u ngarkuan" text={error} />;
    if (results.length === 0) {
      return (
        <EmptyState icon="briefcase" title="Asnjë punë nuk u gjet" text="Provoni të ndryshoni filtrat ose kërkimin.">
          <button type="button" className="btn btn--primary" onClick={() => updateFilters(EMPTY_JOB_FILTERS)}>
            Pastro të gjithë filtrat
          </button>
        </EmptyState>
      );
    }
    return (
      <>
        <div className="jobs-list">
          {pageJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isSaved={savedJobs.includes(job.id)}
              isApplied={appliedJobs.includes(job.id)}
              onToggleSave={() => toggleSave(job.id)}
              onApply={() => setApplyingJob(job)}
            />
          ))}
        </div>
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={changePage} />
      </>
    );
  }

  return (
    <>
      <Header search="none" />
      <JobsHero stats={heroStats} onSearch={(query, city) => updateFilters({ query, city })} />
      <JobFilterBar filters={filters} sort={sort} onChange={updateFilters} onSortChange={setSort} onReset={resetFilters} />

      <main className="jobs-page container" id="jobs-results">
        <aside className="jobs-page__sidebar">
          <JobFilters filters={filters} industryCounts={countBy(jobs, (job) => job.industry)} onChange={updateFilters} />
          <JobAlertCard />
        </aside>

        <section className="jobs-page__results">
          <h2 className="jobs-page__count">
            {formatNumber(results.length)} Vende Punë{' '}
            <span>
              — {industryText} · {typeText}
              {filters.query && ` · "${filters.query}"`}
              {filters.city && ` · ${filters.city}`}
            </span>
          </h2>
          {renderJobs()}
        </section>
      </main>

      <Footer />

      {applyingJob && (
        <ApplyModal
          job={applyingJob}
          onClose={() => setApplyingJob(null)}
          onApplied={(jobId) => setAppliedJobs([...appliedJobs, jobId])}
        />
      )}
    </>
  );
}

export default JobsPage;
