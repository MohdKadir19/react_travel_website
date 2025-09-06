import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
const Counter = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  return (
    <>
      <div className="container">
        <div className="row g-4 g-lg-0">
          <div className="col-12 col-md-6 col-lg-3">
            <div className="d-flex flex-column align-items-center align-items-md-start">
              <div className="count" ref={ref}>
                {inView && (
                  <CountUp start={0} end={9313} duration={40} separator="," />
                )}
              </div>
              <span className="caption">No. of Travels</span>
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-3">
            <div className="d-flex flex-column align-items-center align-items-md-start">
              <div className="count" ref={ref}>
                {inView && (
                  <CountUp start={0} end={8492} duration={45} separator="," />
                )}
              </div>
              <span className="caption">No. of Clients</span>
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-3">
            <div className="d-flex flex-column align-items-center align-items-md-start">
              <div className="count" ref={ref}>
                {inView && (
                  <CountUp start={0} end={100} duration={75} separator="," />
                )}
              </div>
              <span className="caption">No. of Employees</span>
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-3">
            <div className="d-flex flex-column align-items-center align-items-md-start">
              <div className="count" ref={ref}>
                {inView && (
                  <CountUp start={0} end={120} duration={60} separator="," />
                )}
              </div>
              <span className="caption">No. of Countries</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Counter;
