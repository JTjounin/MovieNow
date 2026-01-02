import { useState } from "react";
import MovieModal from "../MovieModal/MovieModal";
import "./MovieGrid.css";

function MovieGrid({ movies }) {
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <>
      <section className="movies-section">
        <div className="movies-grid">
          {movies.map((movie) => (
            <article
              key={movie.id}
              className="movie-card"
              onClick={() => setSelectedMovie(movie)}
            >
              <div className="poster">
                {movie.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title || movie.name}
                  />
                ) : (
                  <div className="no-image">Sem imagem</div>
                )}
              </div>

              <h3 className="movie-title">{movie.title || movie.name}</h3>
            </article>
          ))}
        </div>
      </section>

      <MovieModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    </>
  );
}

export default MovieGrid;
