const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

async function fetchFromTMDB(url) {
  const res = await fetch(url);
  const data = await res.json();
  return data.results || [];
}

export async function getPopular(type = "movie", page = 1) {
  return fetchFromTMDB(
    `${BASE_URL}/${type}/popular?api_key=${API_KEY}&page=${page}`
  );
}

export async function searchMovies(query, type = "movie", page = 1) {
  return fetchFromTMDB(
    `${BASE_URL}/search/${type}?api_key=${API_KEY}&query=${query}&page=${page}`
  );
}

export async function getGenres(type = "movie") {
  const res = await fetch(`${BASE_URL}/genre/${type}/list?api_key=${API_KEY}`);
  const data = await res.json();
  return data.genres || [];
}

export async function getByGenre(type = "movie", genreId, page = 1) {
  return fetchFromTMDB(
    `${BASE_URL}/discover/${type}?api_key=${API_KEY}&with_genres=${genreId}&page=${page}`
  );
}
