import React, { useState } from "react";

function MovieSearch() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false); // 👈 new state for welcome message

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) {
      setError("Please enter a movie name");
      setMovies([]);
      setSearched(false);
      return;
    }

    try {
      setError("");
      setSearched(true); 

      const res = await fetch(`https://www.omdbapi.com/?apikey=fac336fa&s=${query}`

      );
      const data = await res.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setError("No movies found");
        setMovies([]);
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    }

    setQuery("");
  };

return (
  <div className="main-container">
    {/* Show title always at top */}
    <h1 className="app-title">  Movie Finder  </h1>

    <form onSubmit={handleSubmit} className="search-form">
      <input
        type="text"
        className="search-input"
        placeholder="Search for a movie..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit" className="search-btn">Search</button>
    </form>

    {/* Show welcome message only before first search */}
    {!searched && !movies.length && !error && (
      <div className="welcome">
        <h2> Welcome to Movie Finder </h2>
        <p>Search for any movie to begin your journey!</p>
      </div>
    )}

    {error && <p style={{ color: "white", textAlign: "center" }}>{error}</p>}

    {movies.length > 0 && (
      <div className="image-container">
        {movies.map((movie, index) =>
          movie.Poster !== "N/A" ? (
            <div key={index} className="movie-card">
              <img src={movie.Poster} alt={movie.Title} />
              <h3>{movie.Title}</h3>
              <p>{movie.Year}</p>
            </div>
          ) : null
        )}
      </div>
    )}
  </div>
);

}

export default MovieSearch;
