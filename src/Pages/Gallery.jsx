import React from "react";
import { galleryData } from "../API/commanData";
import Breadcrumb from "../components/UI/Breadcrumb";
import GalleryImg from "../components/UI/GalleryImg";
import Explore from "../components/UI/Explore";

const Gallery = () => {
  return (
    <>
      <section className="bg-breadcrumb">
        <Breadcrumb
          title="Gallery"
          subtitle="Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts."
        />
      </section>
      <section className="gallery">
        <div className="container">
          <div className="row g-4">
            {galleryData.map((data) => (
              <GalleryImg key={data.id} data={data} />
            ))}
          </div>
        </div>
      </section>
      <section className="explore bg-theme">
        <Explore />
      </section>
    </>
  );
};

export default Gallery;
