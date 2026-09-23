import './Pagination.css'

const Pagination = ({page, totalPages, onPrev, onNext}) => (
  <nav className="pagination" aria-label="Pagination">
    <button
      type="button"
      onClick={onPrev}
      disabled={page === 1}
      className="page-btn page-btn-prev"
    >
      Prev
    </button>
    <p className="page-status">{page}</p>
    <button
      type="button"
      onClick={onNext}
      disabled={page === totalPages}
      className="page-btn page-btn-next"
    >
      Next
    </button>
  </nav>
)

export default Pagination
