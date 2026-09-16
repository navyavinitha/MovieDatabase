import {useEffect, useState} from 'react'
import {useParams, Link} from 'react-router-dom'
import {
  getMovieDetails,
  getMovieCredits,
  IMG_BASE,
  BACKDROP_BASE,
  PROFILE_BASE,
} from '../services/api'

const formatRuntime = minutes => {
  if (!minutes) return '—'
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${h}h ${m}m`
}

const MovieDetails = () => {
  const {movieId} = useParams()
  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setStatus('loading')

    Promise.all([getMovieDetails(movieId), getMovieCredits(movieId)])
      .then(([details, credits]) => {
        if (cancelled) return
        setMovie(details)
        setCast((credits.cast || []).slice(0, 12))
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
  }, [movieId])

  if (status === 'loading') {
    return (
      <div className="state-message">
        <div className="spinner" aria-hidden="true" />
        <p>Loading movie…</p>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="state-message state-error">
        <p>Couldn&apos;t load this movie: {error}</p>
        <Link to="/" className="details-btn">
          Back to Popular
        </Link>
      </div>
    )
  }

  return (
    <section className="details-page">
      <div
        className="details-hero"
        style={{
          backgroundImage: movie.backdrop_path
            ? `linear-gradient(180deg, rgba(10,10,14,0.35) 0%, rgba(10,10,14,0.95) 100%), url(${BACKDROP_BASE}${movie.backdrop_path})`
            : 'none',
        }}
      >
        <div className="details-hero-inner">
          <div className="details-poster">
            {movie.poster_path ? (
              <img
                src={`${IMG_BASE}${movie.poster_path}`}
                alt={`${movie.title} poster`}
              />
            ) : (
              <div className="poster-fallback">No Image</div>
            )}
          </div>

          <div className="details-info">
            <h1>{movie.title}</h1>
            <div className="details-meta">
              <span className="meta-chip meta-rating">
                ★ {movie.vote_average?.toFixed(1) ?? '—'}
              </span>
              <span className="meta-chip">{formatRuntime(movie.runtime)}</span>
              <span className="meta-chip">{movie.release_date || 'TBA'}</span>
            </div>
            {movie.genres?.length > 0 && (
              <div className="genre-list">
                {movie.genres.map(g => (
                  <span key={g.id} className="genre-chip">
                    {g.name}
                  </span>
                ))}
              </div>
            )}
            <p className="details-overview">
              {movie.overview || 'No overview available.'}
            </p>
          </div>
        </div>
      </div>

      <div className="cast-section">
        <h2>Cast</h2>
        {cast.length === 0 ? (
          <p className="page-subtitle">No cast information available.</p>
        ) : (
          <div className="cast-grid">
            {cast.map(member => (
              <div key={member.credit_id} className="cast-card">
                {member.profile_path ? (
                  <img
                    src={`${PROFILE_BASE}${member.profile_path}`}
                    alt={member.name}
                    loading="lazy"
                  />
                ) : (
                  <div className="cast-fallback">No Photo</div>
                )}
                <p className="cast-name">{member.name}</p>
                <p className="cast-character">{member.character}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default MovieDetails
