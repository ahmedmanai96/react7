import React from "react";

const Filter = ({ setTitleFilter, setRatingFilter }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        placeholder="Filter by title"
        onChange={(e) => setTitleFilter(e.target.value)}
      />

      <input
        placeholder="Filter by rating"
        type="number"
        onChange={(e) => setRatingFilter(Number(e.target.value))}
      />
    </div>
  );
};

export default Filter;

