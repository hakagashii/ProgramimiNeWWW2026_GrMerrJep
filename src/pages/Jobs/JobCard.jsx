import Icon from '../../components/Icon/Icon';
import { JOB_TYPES } from '../../data/options';
import { formatSalary, formatJobDate } from '../../utils/jobFilters';
import { getInitials } from '../../utils/format';

// Kartela e një vendi pune
function JobCard({ job, isSaved, isApplied, onToggleSave, onApply }) {
  const type = JOB_TYPES.find((jobType) => jobType.id === job.type);

  return (
    <article className={`job-card ${job.featured ? 'job-card--featured' : ''}`}>
      {job.featured && <span className="job-card__featured">★ Featured</span>}

      <div className="job-card__logo">{getInitials(job.company)}</div>

      <div className="job-card__main">
        <h3 className="job-card__title">{job.title}</h3>
        <p className="job-card__company">{job.company}</p>
        <div className="job-card__tags">
          <span className={`tag tag--${type.color}`}>{type.label}</span>
          {job.urgent && <span className="tag tag--red">Urgjent</span>}
        </div>
        <p className="job-card__description">{job.description}</p>
        <ul className="job-card__skills">
          {job.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>

      <div className="job-card__side">
        <p className="job-card__salary">{formatSalary(job)}</p>
        <p className="job-card__city">
          <Icon name="mapPin" size={15} filled />
          {job.city}
        </p>
        <p className="job-card__date">{formatJobDate(job.postedAt)}</p>

        <div className="job-card__actions">
          <button
            type="button"
            className={`job-card__save ${isSaved ? 'job-card__save--active' : ''}`}
            onClick={onToggleSave}
            aria-label={isSaved ? 'Hiq nga punët e ruajtura' : 'Ruaj punën'}
            aria-pressed={isSaved}
          >
            <Icon name="heart" size={20} filled={isSaved} />
          </button>
          {isApplied ? (
            <span className="btn btn--secondary job-card__applied">
              <Icon name="check" size={17} strokeWidth={2.5} /> Aplikuar
            </span>
          ) : (
            <button type="button" className="btn btn--primary job-card__apply" onClick={onApply}>
              Apliko <Icon name="arrowRight" size={17} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default JobCard;
