import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'
import {searchMovies} from '../services/api'

const Search = () => {
  const {query} = useParams()

  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)

  useEffect(() => {
    setPage(1)
  }, [query])

  useEffect(() => {
    let cancelled = false

    if (!query) {
      setStatus('idle')
      return () => {
        cancelled = true
      }
    }

    setStatus('loading')

    searchMovies(decodeURIComponent(query), page)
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
  }, [query, page])

  const handlePageChange = newPage => {
    setPage(newPage)
    window.scrollTo({top: 0, behavior: 'smooth'})
  }

  return (
    <section className="page">
      <div className="page-header">
        <h1>Results for &quot;{decodeURIComponent(query || '')}&quot;</h1>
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

      {status === 'success' && movies.length === 0 && (
        <div className="state-message">
          <p>
            No movies found for &quot;{decodeURIComponent(query || '')}
            &quot;.
          </p>
        </div>
      )}

      {status === 'success' && movies.length > 0 && (
        <>
          <div className="movie-grid">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </section>
  )
}

export default Search
