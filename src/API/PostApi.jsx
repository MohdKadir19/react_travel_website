import axios from "axios";

const api = axios.create({
  baseURL: "https://restcountries.com/v3.1",
});

//Api resource url : https://restcountries.com/#endpoints-latest-added-enpoint

//creating a get request function
export const getCountryData = () => {
  return api.get("/all?fields=name,papulation,region,capital,flags");
};

//creating a get request function
export const getCountryDetailsData = (name) => {
  return api.get(
    `name/${name}?fullText=currency,population,lang,capital,region,subregion`
  );
};
