import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <div style={{
      width: "200px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "10px",
      textAlign: "center",
      margin: "10px"
    }}>
      
      <img
        src={movie.posterURL}
        alt={movie.title}
        style={{ width: "100%", borderRadius: "8px" }}
      />

      <h3>{movie.title}</h3>
      <p>⭐ {movie.rating}</p>

      <Link to={`/movie/${movie.id}`}>
        <button style={{ marginTop: "10px" }}>Voir détails</button>
      </Link>
    </div>
  );
};

export default MovieCard;

