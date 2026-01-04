import React from "react";
import { useParams, Link } from "react-router-dom";
import moviesData from "../moviesData";

const MovieDetails = () => {
  const { id } = useParams();
  const movie = moviesData.find((m) => m.id === Number(id));

  return (
    <div style={{ padding: "20px" }}>
      <h1>{movie.title}</h1>
      <p>{movie.description}</p>

      <iframe
        width="700"
        height="400"
        src={movie.trailer}
        title={movie.title}
      ></iframe>

      <br /><br />
      <Link to="/">
        <button>⬅ Back to Home</button>
      </Link>
    </div>
  );
};

export default MovieDetails;

