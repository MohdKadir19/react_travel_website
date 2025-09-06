import React from "react";
import { NavLink } from "react-router-dom";

const CountryCard = ({ item }) => {
  return (
    <>
      <div className="col">
        <div className="card w-100 h-100 position-relative">
          <img
            src={item.flags.svg}
            className="card-img-top d-block m-auto"
            alt={item.flags.alt}
          />
          <div className="card-body text-center">
            {/* <p className="card-text text-center mb-0">
              {item.name.common.length > 5
                ? item.name.common.slice(0, 5) + "..."
                : item.name.common}
            </p> */}
            <NavLink
              to={`/country/${item.name.common}`}
              className="text-decoration-none text-dark"
            >
              <p className="card-text text-center mb-0 fw-semibold">
                {item.name.common}
              </p>
            </NavLink>
            <small className="card-text text-center">
              ({item.capital[0] || "Country Name Not Available"})
            </small>
          </div>
        </div>
      </div>
    </>
  );
};

export default CountryCard;
