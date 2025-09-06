import React from "react";

const SearchBar = ({ search, setSearch }) => {
  return (
    <>
      <label className="text-black mb-0">Search by:</label>
      <input
        className="form-control"
        type="search"
        placeholder="Search by title"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </>
  );
};

export default SearchBar;
