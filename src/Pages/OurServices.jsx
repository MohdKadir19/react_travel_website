import React from "react";
import Services from "../components/services/Services";
import Explore from "../components/UI/Explore";
import Breadcrumb from "../components/UI/Breadcrumb";
import Features from "../components/services/Features";
import KeyFeatures from "../components/services/KeyFeatures";

const OurServices = () => {
  return (
    <>
      <section className="bg-breadcrumb">
        <Breadcrumb
          title="Our Services"
          subtitle="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts."
        />
      </section>
      <section className="discover">
        <Features />
        <KeyFeatures />
      </section>

      <section className="services">
        <Services />
      </section>
      <section className="explore bg-theme">
        <Explore />
      </section>
    </>
  );
};

export default OurServices;
