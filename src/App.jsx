import { useEffect, useState } from "react";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import MovieGrid from "./components/MovieGrid/MovieGrid";

import { getPopular, searchMovies, getByGenre } from "./services/api";

function App() {
  const [movies, setMovies] = useState([]);
  const [type, setType] = useState("movie");
  const [genre, setGenre] = useState(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  async function loadMovies(reset = false) {
    setLoading(true);

    let data = [];

    if (query) {
      data = await searchMovies(query, type, page);
    } else if (genre) {
      data = await getByGenre(type, genre.id, page);
    } else {
      data = await getPopular(type, page);
    }

    const sorted = [...data].sort((a, b) => {
      const t1 = a.title || a.name || "";
      const t2 = b.title || b.name || "";
      return t1.localeCompare(t2);
    });

    setMovies((prev) => (reset ? sorted : [...prev, ...sorted]));

    setLoading(false);
  }

  // carregar inicial / mudanças principais
  useEffect(() => {
    setPage(1);
    loadMovies(true);
  }, [type, genre, query]);

  // scroll infinito
  useEffect(() => {
    function onScroll() {
      if (
        window.innerHeight + window.scrollY >=
          document.body.offsetHeight - 200 &&
        !loading
      ) {
        setPage((p) => p + 1);
      }
    }

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [loading]);

  useEffect(() => {
    if (page > 1) loadMovies();
  }, [page]);

  return (
    <>
      <Header
        type={type}
        onChangeType={setType}
        onSelectGenre={setGenre}
        onGoHome={() => {
          setGenre(null);
          setQuery("");
          setPage(1);
        }}
      />

      <Hero
        onSearch={(value) => {
          setQuery(value);
          setGenre(null);
          setPage(1);
        }}
      />

      <MovieGrid movies={movies} loading={loading} />
    </>
  );
}

export default App;
