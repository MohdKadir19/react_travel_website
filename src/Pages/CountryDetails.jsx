import React, { useEffect, useState, useTransition } from "react";
import { NavLink, useParams } from "react-router-dom";
import { getCountryDetailsData } from "../API/PostApi";
import Loader from "../components/UI/Loader";

const CountryDetails = () => {
  const params = useParams();
  const [isPending, startTransition] = useTransition();
  const [country, setCountry] = useState();
  useEffect(() => {
    startTransition(async () => {
      const res = await getCountryDetailsData(params.id);
      console.log(res.data[0]);
      setCountry(res.data[0]);
      //console.log(Object.keys(res.data[0].name.nativeName));
    });
  }, []);
  if (isPending) return <Loader />;
  //console.log(params);
  return (
    <>
      <section className="countrydetails">
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-lg-4">
              <div className="detailsimg mx-auto">
                <img
                  src={country?.flags?.svg}
                  alt={country?.name?.official}
                  className="img-fluid mx-auto d-block"
                />
              </div>
            </div>
            <div className="col-12 col-lg-8">
              <p className="mb-3 h4">
                {country?.name?.official || "Country Name Not Available"}
              </p>
              {/* <p>
                {Object.keys(country?.name?.nativeName)
                  .map((key) => country?.name?.nativeName[key].common)
                  .join(" ,")}
              </p> */}
              <p className="mb-2">
                <strong>Population: </strong>
                {country?.population.toLocaleString()}
              </p>
              <p className="mb-2">
                <strong>Region: </strong>
                {country?.region}
              </p>
              <p className="mb-2">
                <strong>Subregion: </strong>
                {country?.subregion}
              </p>
              <p className="mb-2">
                <strong>Capital: </strong>
                {country?.capital}
              </p>
              <p>
                <strong>Currencies: </strong>

                {Object.keys(country?.currencies || {}).join(", ") || "N/A"}
              </p>
              <div className="text-end">
                <NavLink
                  to="/country"
                  className="btn-custom text-decoration-none px-4"
                >
                  Go back
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* {country.map((item) => (
        <div>{item.}</div>
      ))} */}
    </>
  );
};

export default CountryDetails;
