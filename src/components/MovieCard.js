import {Link} from 'react-router-dom'
import {IMG_BASE} from '../services/api'

const MovieCard = ({movie}) => {
  const year = movie.release_date ? movie.release_date.slice(0, 4) : 'TBA'

  return (
    <article className="movie-card">
      <div className="poster-wrap">
        {movie.poster_path ? (
          <img
            src={`${IMG_BASE}${movie.poster_path}`}
            alt={`${movie.title} poster`}
            loading="lazy"
          />
        ) : (
          <div className="poster-fallback">No Image</div>
        )}
        <span className="rating-badge" title="Average rating">
          {movie.vote_average}
        </span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{movie.title}</h3>
        <p className="card-year">{year}</p>
        <Link to={`/movie/${movie.id}`}>
          <button type="button" className="details-btn">
            View Details
          </button>
        </Link>
      </div>
    </article>
  )
}

export default MovieCard
