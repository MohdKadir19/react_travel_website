import React from "react";
import { featuresData } from "../../API/commanData";

const Features = () => {
  return (
    <>
      <div className="container mb-5">
        <div className="row">
          {featuresData.map((data) => (
            <div
              className="col-12 col-md-6 col-lg-3 mb-4 mb-lg-0"
              key={data.id}
            >
              <div className="media">
                <img
                  src={data.image}
                  alt=""
                  className="img-fluid rounded-4 mb-3"
                />
                <h3 className="fw-normal">{data.title}</h3>
                <p>{data.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Features;
