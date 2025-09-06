import React, { useEffect, useState } from "react";
import Title from "../UI/Title";
import VideoImg from "../../assets/images/hero-slider-2.jpg";
import UlList from "../UI/UlList";
import { Link } from "react-router-dom";
import VideoModel from "../UI/VideoModel";

const TakeTour = () => {
  const [videoShow, setVideoShow] = useState(false);
  //console.log(open);
  useEffect(() => {
    const scrollbar = document.body.classList;
    videoShow ? scrollbar.add("modal-open") : scrollbar.remove("modal-open");
  }, [videoShow]);
  return (
    <>
      <div className="container">
        <div className="row justify-content-between align-items-center">
          <div className="col-lg-6 col-12">
            <figure className="position-relative img-play-video">
              <div
                onClick={() => setVideoShow(true)}
                className="position-absolute top-50 start-50 translate-middle video-play-button"
              >
                <span></span>
              </div>
              <img src={VideoImg} alt="" className="img-fluid rounded-4" />
            </figure>
          </div>
          <div className="col-lg-5 col-12">
            <Title title="Take a look at Tour Video" align="left" />
            <p>
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia, there live the blind texts. Separated
              they live in Bookmarksgrove right at the coast of the Semantics, a
              large language ocean.
            </p>
            <p className="mb-4">
              A small river named Duden flows by their place and supplies it
              with the necessary regelialia. It is a paradisematic country, in
              which roasted parts of sentences fly into your mouth.
            </p>
            <UlList />
            <Link className="btn-custom text-decoration-none px-4">
              Get Started
            </Link>
          </div>
        </div>
      </div>

      {videoShow && (
        <VideoModel videoShow={videoShow} setVideoShow={setVideoShow} />
      )}
    </>
  );
};

export default TakeTour;
