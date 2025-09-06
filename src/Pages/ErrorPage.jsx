import React from "react";
import Img404 from "../assets/images/404.png";
import { NavLink } from "react-router-dom";

const ErrorPage = () => {
  return (
    <>
      <section className="vh-100 d-flex justify-content-center align-items-center w-100">
        <div className="container">
          <div className="row text-center">
            <div className="col-12">
              <img
                src={Img404}
                className="img-fluid mb-3"
                width={400}
                alt="404"
              />
              <p className="mb-4">
                We’re sorry, the page you have looked for does not exist in our
                website! <br />
                Maybe go to our home page or try to use a search?
              </p>
              <NavLink to="/" className="btn-custom text-decoration-none px-4">
                Back to home
              </NavLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ErrorPage;
