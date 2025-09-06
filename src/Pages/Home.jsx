import React from "react";
import Services from "../components/services/Services";
import Counter from "../components/counter/Counter";
import Hero from "../components/UI/Hero";
import PopularDestination from "../components/destination/PopularDestination";
import Testimonials from "../components/testimonials/Testimonials";
import Discount from "../components/discount/Discount";
import TakeTour from "../components/tour/TakeTour";
import Explore from "../components/UI/Explore";

const Home = () => {
  return (
    <>
      <section className="hero">
        <Hero />
      </section>
      <section className="services">
        <Services />
      </section>
      <section className="counter pt-0">
        <Counter />
      </section>
      <section className="destination">
        <PopularDestination />
      </section>
      <section className="bg-light testimonials">
        <Testimonials />
      </section>
      <section className="discount">
        <Discount />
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

export default Home;
