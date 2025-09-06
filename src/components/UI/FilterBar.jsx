import React from "react";
import { BsSortDown, BsSortUp } from "react-icons/bs";

const FilterBar = ({ filter, setFilter, countries, setCountries }) => {
  const sortCountries = (value) => {
    const sortCountries = [...countries].sort((a, b) => {
      return value === "Asc"
        ? a.name.common.localeCompare(b.name.common)
        : b.name.common.localeCompare(a.name.common);
    });
    setCountries(sortCountries);
  };
  return (
    <>
      <div className="d-flex justify-content-end">
        <div className="d-flex flex-column">
          <label className="text-black mb-0">Sort by:</label>
          <div className="d-flex">
            <span className="d-block me-3">
              <BsSortDown
                fontSize={22}
                title="Descending"
                onClick={() => sortCountries("Dec")}
                className="cursor-pointer"
              />
            </span>
            <span className="d-block">
              <BsSortUp
                fontSize={22}
                title="Ascending"
                onClick={() => sortCountries("Asc")}
                className="cursor-pointer"
              />
            </span>
          </div>
        </div>
        <div className="ms-4">
          <label className="text-black mb-0">Filter by:</label>
          <select
            className="form-control custom-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Africa">Africa</option>
            <option value="Americas">Americas</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="Oceania">Oceania</option>
          </select>
        </div>
      </div>
    </>
  );
};

export default FilterBar;
