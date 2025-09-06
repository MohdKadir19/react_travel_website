import React from "react";
import Title from "./Title";
import { NavLink } from "react-router-dom";

const Explore = () => {
  return (
    <>
      <div className="container">
        <div className="row px-0">
          <Title
            textColor="light"
            title="Lets you Explore the Best. Contact Us Now"
          />
          <div className="row text-center">
            <p className="lead mb-4 lead text-white opacity-75">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Excepturi, fugit?
            </p>
            <div>
              <NavLink
                to="/contact"
                onClick={window.scrollTo(0, 0)}
                className="btn-custom btn--border text-decoration-none fw-semibold px-4"
              >
                Get in touch
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Explore;
