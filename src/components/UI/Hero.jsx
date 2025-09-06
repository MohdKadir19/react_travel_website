import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { IoIosArrowRoundForward } from "react-icons/io";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { sliderData } from "../../API/commanData";

const Hero = () => {
  return (
    <>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <div className="intro-wrap position-relative z-1">
              <h1 className="mb-4 mb-lg-5 text-white">
                <span className="d-block">Let's Enjoy Your </span>
                Trip In
                <span>
                  {" "}
                  <Typewriter
                    words={[
                      "San Francisco.",
                      " Paris.",
                      " New Zealand.",
                      " Maui.",
                      " London.",
                    ]}
                    loop={true}
                    cursor
                    cursorStyle="|"
                    typeSpeed={60}
                    deleteSpeed={130}
                    delaySpeed={1000}
                  />
                </span>
              </h1>
            </div>
            <button className="btn-custom btn--border mb-xl-0 mb-4">
              Get Started <IoIosArrowRoundForward fontSize={25} />
            </button>
          </div>
          <div className="col-lg-5">
            <div className="hero-img">
              <Swiper
                effect="fade"
                modules={[EffectFade, Autoplay, Navigation, Pagination]}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                //pagination={{ clickable: true }}
                className="h-100"
              >
                {sliderData.map((src, index) => (
                  <SwiperSlide key={index}>
                    <img
                      src={src}
                      alt={`slide-${index}`}
                      className="w-100 h-100"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
