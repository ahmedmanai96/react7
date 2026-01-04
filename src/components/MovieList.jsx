import React, { useState } from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ movies, addMovie }) => {
  const [title, setTitle] = useState("");
  const [poster, setPoster] = useState("");
  const [desc, setDesc] = useState("");
  const [rating, setRating] = useState(0);
  const [trailer, setTrailer] = useState("");

  const handleAdd = () => {
    addMovie({
      id: Math.random(),
      title,
      description: desc,
      posterURL: poster,
      rating,
      trailer
    });
  };

  return (
    <div>
      <h2>Add Movie</h2>

      <input placeholder="title" onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="poster" onChange={(e) => setPoster(e.target.value)} />
      <input placeholder="description" onChange={(e) => setDesc(e.target.value)} />
      <input placeholder="rating" onChange={(e) => setRating(e.target.value)} />
      <input placeholder="trailer embed link" onChange={(e) => setTrailer(e.target.value)} />
      
      <button onClick={handleAdd}>Add</button>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;

