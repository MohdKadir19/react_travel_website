import React from "react";

const ServiceCard = ({ item }) => {
  return (
    <>
      <div className="card">
        <div className="align-self-center">
          <img src={item.icon} alt={item.title} width={64} className="mb-2" />
          <h3>{item.title}</h3>
          <p className="mb-0">{item.details}</p>
        </div>
      </div>
    </>
  );
};

export default ServiceCard;
