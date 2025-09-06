import React, { useEffect, useRef, useState } from "react";
import Title from "../UI/Title";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { destinationData } from "../../API/commanData";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
const PopularDestination = () => {
  const [slides, setSlides] = useState(destinationData);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null); // Reference to Swiper instance

  useEffect(() => {
    setSlides(slides);
  }, [slides]);
  useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, [slides]); // Runs after slides are set
  return (
    <>
      <div className="container">
        <Title title="Popular Destination" />
        <div className="mt-4 position-relative">
          <button
            ref={prevRef}
            className="position-absolute top-50 translate-middle border-0 bg-transparent arrow left z-2"
          >
            <BsArrowLeft fontSize={30} />
          </button>
          {slides.length > 0 ? (
            <Swiper
              modules={[Autoplay, Pagination, Navigation]}
              slidesPerView={3.8} // Ensures centering effect
              centeredSlides={true}
              spaceBetween={30}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              onSwiper={(swiper) => (swiperRef.current = swiper)} // Save Swiper instance
              //pagination={{ clickable: true }}
              loop={true}
              className="w-100"
              breakpoints={{
                320: { slidesPerView: 1, spaceBetween: 10 },
                640: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 30 },
              }}
            >
              {slides.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="item position-relative">
                    <div className="position-absolute text">
                      <h3>{item.title}</h3>
                      <span className="location">{item.location}</span>
                    </div>
                    <img
                      src={item.img}
                      alt={`slide-${item.id}`}
                      className="img-fluid"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="h-50 d-flex align-items-center justify-content-center text-dark">
              Loading slides...
            </div>
          )}
          <button
            ref={nextRef}
            className="position-absolute top-50  translate-middle border-0 bg-transparent arrow right z-2"
          >
            <BsArrowRight fontSize={30} />
          </button>
        </div>
      </div>
    </>
  );
};

export default PopularDestination;
