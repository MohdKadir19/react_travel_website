import React, { useEffect, useRef, useState } from "react";
import Title from "../UI/Title";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { testimonialsData } from "../../API/commanData";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

const Testimonials = () => {
  const [slides, setSlides] = useState(testimonialsData);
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
        <Title title="Testimonials" />
        <div className="row justify-content-center">
          <div className="col-12 col-lg-7">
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
                  slidesPerView={1} // Ensures centering effect
                  centeredSlides={true}
                  spaceBetween={30}
                  autoplay={{ delay: 5000, disableOnInteraction: false }}
                  onSwiper={(swiper) => (swiperRef.current = swiper)} // Save Swiper instance
                  // pagination={{ clickable: false }}
                  loop={true}
                  className="w-100"
                  breakpoints={{
                    320: {
                      slidesPerView: 1,
                      spaceBetween: 10,
                    },
                    640: { slidesPerView: 1, spaceBetween: 20 },
                    1024: { slidesPerView: 1, spaceBetween: 30 },
                  }}
                >
                  {slides.map((item, index) => (
                    <SwiperSlide key={index}>
                      <div className="item position-relative text-center">
                        <img
                          src={item.clientImg}
                          alt={`slide-${item.id}`}
                          className="img-fluid rounded-circle mb-2"
                          width={70}
                          height={70}
                        />
                        <div className="text">
                          <h3 className="text-black">{item.clientName}</h3>
                          <blockquote>
                            <p className="text-dark">{item.content}</p>
                          </blockquote>
                        </div>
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
        </div>
      </div>
    </>
  );
};

export default Testimonials;
