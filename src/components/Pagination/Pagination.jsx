import Icon from '../Icon/Icon';
import './Pagination.css';

// Kthen numrat që shfaqen, p.sh. [1, 2, 3, 4, 5, '...', 12]
function getPageNumbers(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }
  if (current <= 4) return [1, 2, 3, 4, 5, '...', total];
  if (current >= total - 3) return [1, '...', total - 4, total - 3, total - 2, total - 1, total];
  return [1, '...', current - 1, current, current + 1, '...', total];
}

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null; // nuk ka nevojë për faqe

  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <nav className="pagination" aria-label="Faqet">
      <button
        className="pagination__button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Faqja e mëparshme"
      >
        <Icon name="arrowLeft" size={18} />
      </button>

      {pages.map((page, index) =>
        page === '...' ? (
          <span key={`dots-${index}`} className="pagination__button pagination__dots">
            ...
          </span>
        ) : (
          <button
            key={page}
            className={`pagination__button ${page === currentPage ? 'pagination__button--active' : ''}`}
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </button>
        )
      )}

      <button
        className="pagination__button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Faqja tjetër"
      >
        <Icon name="arrowRight" size={18} />
      </button>
    </nav>
  );
}

export default Pagination;
