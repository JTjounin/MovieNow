import { useState } from "react";
import "./Hero.css";

function Hero({ onSearch }) {
  const [value, setValue] = useState("");

  function submit(e) {
    e.preventDefault();
    onSearch(value);
  }

  return (
    <section className="hero">
      <form className="search-form" onSubmit={submit}>
        <span className="icon">🔍</span>
        <input
          placeholder="Buscar filme ou série..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </form>
    </section>
  );
}

export default Hero;
