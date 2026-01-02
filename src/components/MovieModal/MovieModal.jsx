import { useEffect } from "react";
import "./MovieModal.css";

function MovieModal({ movie, onClose }) {
  useEffect(() => {
    if (movie) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [movie]);

  if (!movie) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <div className="modal-body">
          <img
            src={
              movie.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : ""
            }
            alt={movie.title || movie.name}
          />

          <div className="modal-info">
            <h2>{movie.title || movie.name}</h2>

            <p className="overview">
              {movie.overview || "Descrição não disponível."}
            </p>

            <div className="details">
              <span>⭐ {movie.vote_average?.toFixed(1)}</span>
              <span>{movie.release_date || movie.first_air_date}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
