import React, { useEffect, useState, useTransition } from "react";
import { getCountryData } from "../API/PostApi";
import Loader from "../components/UI/Loader";
import CountryCard from "../components/UI/CountryCard";
import SearchBar from "../components/UI/SearchBar";
import FilterBar from "../components/UI/FilterBar";
import Breadcrumb from "../components/UI/Breadcrumb";
import Explore from "../components/UI/Explore";

const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  useEffect(() => {
    startTransition(async () => {
      const res = await getCountryData();
      //console.log(res);
      setCountries(res.data);
    });
  }, []);

  //search and filter logic
  const searchData = countries.filter((item) => {
    return (
      (filter === "All" || item.region === filter) &&
      item.name.common.toLowerCase().includes(search.toLowerCase())
    );
  });

  console.log(filter);
  if (isPending) return <Loader />;
  return (
    <>
      <section className="bg-breadcrumb">
        <Breadcrumb
          title="Country List"
          subtitle="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts."
        />
      </section>
      <section className="country">
        <div className="container">
          <div className="row mb-4 justify-content-between">
            <div className="col-5 col-md-3">
              <SearchBar search={search} setSearch={setSearch} />
            </div>
            <div className="col-7 col-md-3">
              <FilterBar
                filter={filter}
                setFilter={setFilter}
                countries={countries}
                setCountries={setCountries}
              />
            </div>
          </div>
          <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-2 g-md-4">
            {searchData.length > 0 ? (
              searchData.map((item, index) => (
                <CountryCard key={index} item={item} />
              ))
            ) : (
              <p className="text-gray-500 text-center">No results found.</p>
            )}
          </div>
        </div>
      </section>
      <section className="explore bg-theme">
        <Explore />
      </section>
    </>
  );
};

export default Country;
