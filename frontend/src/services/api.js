const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const MISSING_KEY_MESSAGE =
  "TMDB API key is missing. Copy frontend/.env.example to frontend/.env, set VITE_TMDB_API_KEY, then restart the dev server.";

const requireKey = () => {
  if (!API_KEY) {
    const error = new Error(MISSING_KEY_MESSAGE);
    error.code = "MISSING_API_KEY";
    throw error;
  }
};

export const getPopularMovies = async () => {
  requireKey();
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  const data = await response.json();
  return data.results;
};

export const searchMovies = async (query) => {
  requireKey();
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}`
  );
  const data = await response.json();
  return data.results;
};
