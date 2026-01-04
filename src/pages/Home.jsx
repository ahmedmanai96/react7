import React, { useState } from "react";
import MovieList from "../components/MovieList";
import Filter from "../components/Filter";
import moviesData from "../moviesData";

const Home = () => {
  const [movies, setMovies] = useState(moviesData);
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const handleAddMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎬 Movie App Router</h1>

      <Filter
        setTitleFilter={setTitleFilter}
        setRatingFilter={setRatingFilter}
      />

      <MovieList
        movies={movies.filter(
          (m) =>
            m.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
            m.rating >= ratingFilter
        )}
        addMovie={handleAddMovie}
      />
    </div>
  );
};

export default Home;

