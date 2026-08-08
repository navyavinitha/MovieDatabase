import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import { getUpcomingMovies } from "../services/api";

const Upcoming = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    getUpcomingMovies(page)
      .then((data) => {
        if (cancelled) return;
        setMovies(data.results || []);
        setTotalPages(Math.min(data.total_pages || 1, 500));
        setStatus("success");
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [page]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="page">
      <div className="page-header">
        <h1>Upcoming</h1>
        <p className="page-subtitle">Coming soon to a screen near you</p>
      </div>

      {status === "loading" && (
        <div className="state-message">
          <div className="spinner" aria-hidden="true" />
          <p>Loading movies…</p>
        </div>
      )}

      {status === "error" && (
        <div className="state-message state-error">
          <p>Couldn't load movies: {error}</p>
        </div>
      )}

      {status === "success" && (
        <>
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
        </>
      )}
    </section>
  );
};

export default Upcoming;