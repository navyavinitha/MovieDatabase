
const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const IMG_BASE = "https://image.tmdb.org/t/p/w500";
export const BACKDROP_BASE = "https://image.tmdb.org/t/p/w1280";
export const PROFILE_BASE = "https://image.tmdb.org/t/p/w185";

async function request(path, params = {}) {
  const url = new URL(`${BASE_URL}${path}`);
  url.searchParams.set("api_key", API_KEY);
  url.searchParams.set("language", "en-US");
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`TMDB request failed: ${response.status}`);
  }
  return response.json();
}

export function getPopularMovies(page = 1) {
  return request("/movie/popular", { page });
}

export function getTopRatedMovies(page = 1) {
  return request("/movie/top_rated", { page });
}

export function getUpcomingMovies(page = 1) {
  return request("/movie/upcoming", { page });
}

export function getMovieDetails(movieId) {
  return request(`/movie/${movieId}`);
}

export function getMovieCredits(movieId) {
  return request(`/movie/${movieId}/credits`);
}

export function searchMovies(query, page = 1) {
  return request("/search/movie", { query, page });
}