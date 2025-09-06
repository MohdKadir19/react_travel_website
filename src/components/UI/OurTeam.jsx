import React from "react";
import Title from "./Title";
import { teamData } from "../../API/commanData";

const OurTeam = () => {
  return (
    <>
      <div className="container">
        <Title
          title="Our Team"
          subtitle="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean."
        />
        <div className="row mt-5">
          {teamData.map((elem) => (
            <div className="col-md-6 col-lg-3 mb-3 mb-lg-0" key={elem.id}>
              <div className="team">
                <img
                  src={elem.image || "Image is not Available"}
                  alt={elem.name}
                  className="img-fluid rounded-4 mb-4"
                />
                <div className="px-3">
                  <h3 className="mb-0">{elem.name}</h3>
                  <p>{elem.designation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default OurTeam;
