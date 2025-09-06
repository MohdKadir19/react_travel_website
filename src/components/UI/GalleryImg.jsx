import React from "react";

const GalleryImg = ({ data }) => {
  return (
    <>
      <div className={`${data.col}`}>
        <div className="position-relative overflow-hidden rounded-4 h-100">
          <img
            src={data.src}
            alt={`Gallery-${data.id}`}
            className="img-fluid w-100 h-100"
          />
        </div>
      </div>
    </>
  );
};

export default GalleryImg;
