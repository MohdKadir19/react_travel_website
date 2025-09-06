import React from "react";
import TakeTour from "../components/tour/TakeTour";
import Explore from "../components/UI/Explore";
import Breadcrumb from "../components/UI/Breadcrumb";
import OurTeam from "../components/UI/OurTeam";
import UlList from "../components/UI/UlList";
import Title from "../components/UI/Title";
import aboutImg from "../assets/images/slider-5.jpg";
import Testimonials from "../components/testimonials/Testimonials";

const About = () => {
  document.title = "About Us | My Website";
  return (
    <>
      <section className="bg-breadcrumb">
        <Breadcrumb
          title="About Us"
          subtitle="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts."
        />
      </section>
      <section className="about-us">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <img
                src={aboutImg}
                alt=""
                className="img-fluid rounded-4 mb-4 mb-lg-0"
              />
            </div>
            <div className="col-lg-5 ms-auto ps-lg-5">
              <Title title="About Tour" align="left" />
              <p className="mb-4">
                Far far away, behind the word mountains, far from the countries
                Vokalia and Consonantia, there live the blind texts. Separated
                they live in Bookmarksgrove right at the coast of the Semantics,
                a large language ocean.
              </p>
              <UlList />
            </div>
          </div>
        </div>
      </section>
      <section className="our-team">
        <OurTeam />
      </section>
      <section className="bg-light testimonials">
        <Testimonials />
      </section>
      <section className="tour">
        <TakeTour />
      </section>
      <section className="explore bg-theme">
        <Explore />
      </section>
    </>
  );
};

export default About;
