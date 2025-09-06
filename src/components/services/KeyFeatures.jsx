import React from "react";
import { keyFeaturesData } from "../../API/commanData";
import { FaFutbol, FaPaperPlane, FaTag, FaUserTie } from "react-icons/fa";

const KeyFeatures = () => {
  const IconMap = {
    paperplane: <FaPaperPlane />,
    fatag: <FaTag />,
    usertie: <FaUserTie />,
    futbol: <FaFutbol />,
  };
  return (
    <>
      <div className="container">
        <div className="row">
          {keyFeaturesData.map((item) => (
            <div
              className="col-12 col-md-6 col-lg-3 mb-4 mb-lg-0"
              key={item.id}
            >
              <div className="key-points text-center">
                <span className="d-block mb-4">{IconMap[item.icon]}</span>
                <h3 className="fw-bold mb-3">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default KeyFeatures;
