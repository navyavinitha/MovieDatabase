import {useEffect, useState} from 'react'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'
import {getTopRatedMovies} from '../services/api'

const TopRated = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(Infinity)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setStatus('loading')

    getTopRatedMovies(page)
      .then(data => {
        if (cancelled) return
        setMovies(data.results || [])
        setTotalPages(Math.min(data.total_pages || 1, 500))
        setStatus('success')
      })
      .catch(err => {
        if (cancelled) return
        setError(err.message)
        setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [page])

  const handleNext = () => {
    setPage(prev => Math.min(prev + 1, totalPages))
    window.scrollTo({top: 0, behavior: 'smooth'})
  }

  const handlePrev = () => {
    setPage(prev => Math.max(prev - 1, 1))
    window.scrollTo({top: 0, behavior: 'smooth'})
  }

  return (
    <section className="page">
      <div className="page-header">
        <h1>Top Rated</h1>
        <p className="page-subtitle">
          The highest-rated films, according to audiences
        </p>
      </div>

      {status === 'loading' && (
        <div className="state-message">
          <div className="spinner" aria-hidden="true" />
          <p>Loading movies…</p>
        </div>
      )}

      {status === 'error' && (
        <div className="state-message state-error">
          <p>Couldn't load movies: {error}</p>
        </div>
      )}

      {status === 'success' && (
        <div className="movie-grid">
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  )
}

export default TopRated
