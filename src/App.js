import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    fetch("/api/movies")
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch((err) => console.error(err));
  }, []);

  const openMovie = async (id) => {
    try {
      const response = await fetch(`/api/movies/${id}`);
      const movie = await response.json();
      setSelectedMovie(movie);
    } catch (err) {
      console.error(err);
    }
  };

  if (selectedMovie) {
    return (
      <div className="container">
        <button
          className="back-btn"
          onClick={() => setSelectedMovie(null)}
        >
          ← Back to Movies
        </button>

        <h1>{selectedMovie.title}</h1>

        {Object.entries(selectedMovie).map(([key, value]) => (
          <p key={key}>
            <strong>{key}:</strong>{" "}
            {key === "release_date"
              ? new Date(value).toLocaleDateString()
              : key === "runtime"
              ? `${value} minutes`
              : typeof value === "object"
              ? JSON.stringify(value)
              : String(value)}
          </p>
        ))}
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Movies</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => openMovie(movie.id)}
          >
            <h2>{movie.title}</h2>

            <p>{movie.tagline}</p>

            <p>Rating: {movie.vote_average}/10</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;