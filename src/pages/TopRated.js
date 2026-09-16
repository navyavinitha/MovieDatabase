import {useEffect, useState} from 'react'
import MovieCard from '../components/MovieCard'
import {getTopRatedMovies} from '../services/api'

const TopRated = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(500)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)

  useEffect(() => {
    setStatus('loading')

    getTopRatedMovies(page)
      .then(data => {
        setMovies(data.results || [])
        setTotalPages(Math.min(data.total_pages || 500, 500))
        setStatus('success')
      })
      .catch(err => {
        setError(err.message)
        setStatus('error')
      })
  }, [page])

  const handlePrev = () => {
    if (page > 1) {
      setPage(prevPage => prevPage - 1)
      window.scrollTo({top: 0, behavior: 'smooth'})
    }
  }

  const handleNext = () => {
    if (page < totalPages) {
      setPage(prevPage => prevPage + 1)
      window.scrollTo({top: 0, behavior: 'smooth'})
    }
  }

  return (
    <section className="page">
      <div className="page-header">
        <p className="page-subtitle">The best-reviewed movies of all time</p>
      </div>

      {status === 'loading' && (
        <div className="state-message">
          <div className="spinner" aria-hidden="true" />
          <p>Loading movies…</p>
        </div>
      )}

      {status === 'error' && (
        <div className="state-message state-error">
          <p>Couldn&apos;t load movies: {error}</p>
        </div>
      )}

      {status === 'success' && (
        <>
          <div className="movie-grid">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          <div className="pagination">
            <button
              type="button"
              className="page-btn"
              onClick={handlePrev}
              disabled={page === 1}
            >
              Prev
            </button>

            <p className="page-status">{page}</p>

            <button
              type="button"
              className="page-btn"
              onClick={handleNext}
              disabled={page === totalPages}
            >
              Next
            </button>
          </div>
        </>
      )}
    </section>
  )
}

export default TopRated
