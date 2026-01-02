import { useEffect, useState } from "react";
import styles from "./Header.module.css";
import { getGenres } from "../../services/api";

function Header({ type, onChangeType, onSelectGenre, onGoHome }) {
  const [genres, setGenres] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState(null);

  useEffect(() => {
    async function loadGenres() {
      const data = await getGenres(type);
      setGenres(data);
    }

    loadGenres();
  }, [type]);

  function handleSelectGenre(genre) {
    setSelectedGenre(genre);
    onSelectGenre(genre);
    setOpen(false);
  }

  return (
    <header className={styles.header}>
      <div className={styles.logo} onClick={onGoHome}>
        MovieNow
      </div>

      <nav className={styles.nav}>
        <button
          className={type === "movie" ? styles.active : ""}
          onClick={() => onChangeType("movie")}
        >
          Filmes
        </button>

        <button
          className={type === "tv" ? styles.active : ""}
          onClick={() => onChangeType("tv")}
        >
          Séries
        </button>

        <div
          className={styles.dropdown}
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <button className={styles.genreBtn}>
            {selectedGenre ? selectedGenre.name : "Gêneros"}
          </button>

          {open && (
            <ul className={styles.menu}>
              {genres.map((genre) => (
                <li
                  key={genre.id}
                  onClick={() => handleSelectGenre(genre)}
                  className={
                    selectedGenre?.id === genre.id ? styles.selected : ""
                  }
                >
                  {genre.name}
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;
