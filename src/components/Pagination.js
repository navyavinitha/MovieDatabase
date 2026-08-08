import './Pagination.css'

const Pagination = ({page, totalPages, onPageChange}) => {
  if (totalPages <= 1) return null

  const goTo = p => {
    const clamped = Math.min(Math.max(p, 1), totalPages)
    if (clamped !== page) onPageChange(clamped)
  }

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        onClick={() => goTo(page - 1)}
        disabled={page === 1}
        className="page-btn"
      >
        ← Prev
      </button>
      <span className="page-status">
        Page <strong>{page}</strong> of <strong>{totalPages}</strong>
      </span>
      <button
        onClick={() => goTo(page + 1)}
        disabled={page === totalPages}
        className="page-btn"
      >
        Next →
      </button>
    </nav>
  )
}

export default Pagination
