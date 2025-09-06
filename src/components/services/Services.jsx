import React from "react";
import ServiceCard from "../UI/ServiceCard";
import Title from "../UI/Title";
import { servicesData } from "../../API/commanData";
import serviceBg from "../../assets/images/service-bg.jpg";

const Services = () => {
  return (
    <>
      <div className="container">
        <Title
          title="Our Services"
          subtitle="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean."
        />
        <div className="row align-stretch mt-5">
          <div className="col-lg-4">
            <div className="h-100">
              <div className="h-100">
                <div
                  className="service-bg h-100"
                  style={{ backgroundImage: `url(${serviceBg})` }}
                ></div>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-12 col-md-12 col-lg-8 d-md-flex position-relative flex-wrap gap-4">
            {servicesData.map((item) => (
              <ServiceCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
