import React from "react";
import Title from "../UI/Title";
import { discountData } from "../../API/commanData";
import { FaMapMarkerAlt } from "react-icons/fa";

const Discount = () => {
  const iconMap = {
    FaMapMarkerAlt: <FaMapMarkerAlt />,
  };
  return (
    <>
      <div className="container">
        <Title
          title="Special Offers & Discounts"
          subtitle="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean."
        />
        <div className="row mt-5">
          {discountData.map((item) => (
            <div
              className="col-6 col-sm-6 col-md-6 col-lg-3 mb-4 mb-lg-0"
              key={item.id}
            >
              <div className="text-left">
                <div className="mb-3">
                  <img
                    src={item.imgSrc}
                    className="img-fluid rounded-4"
                    alt={item.title}
                  />
                </div>
                <div className="d-flex align-items-center mb-2">
                  <span className="me-2" style={{ fontSize: "16px" }}>
                    {iconMap.FaMapMarkerAlt}
                  </span>
                  <span className="mt-1 fw-medium">{item.location}</span>
                </div>
                <div>
                  <h3 className="mb-1">{item.title}</h3>
                  <p className="price mb-0">₹{item.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Discount;
