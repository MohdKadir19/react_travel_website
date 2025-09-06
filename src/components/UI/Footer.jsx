import React from "react";
import { Link, NavLink } from "react-router-dom";
import ContactInfo from "./ContactInfo";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { socialData } from "../../API/commanData";

const Footer = () => {
  const year = new Date().getFullYear();
  const socialIcon = {
    facebook: <FaFacebookF />,
    twitter: <FaTwitter />,
    linkedin: <FaLinkedinIn />,
    youtube: <FaYoutube />,
    instagram: <FaInstagram />,
  };
  return (
    <>
      <footer className="footer py-5">
        <div className="container mb-5">
          <div className="row">
            <div className="col-md-6 col-lg-4">
              <div className="mb-4 widget">
                <h3 className="heading text-capitalize mb-4">Travisa</h3>
                <p className="text">
                  Far far away, behind the word mountains, far from the
                  countries Vokalia and Consonantia, there live the blind texts.
                </p>
              </div>
              <div className="widget">
                <ul className="list-unstyled social d-flex g-1">
                  {socialData.map((link) => (
                    <li key={link.id}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {socialIcon[link.icon] || link.name.slice(0, 2)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-md-6 col-lg-2">
              <div className="widget mb-4">
                <h3 className="heading text-capitalize mb-4">Quick Links</h3>
                <ul className="list-unstyled">
                  <li>
                    <NavLink className="links">Home</NavLink>
                  </li>
                  <li>
                    <NavLink className="links">About us</NavLink>
                  </li>
                  <li>
                    <NavLink className="links">Gallery</NavLink>
                  </li>
                  <li>
                    <NavLink className="links">Contact us</NavLink>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-6 col-lg-2">
              <div className="widget mb-4">
                <h3 className="heading text-capitalize mb-4">Resources</h3>
                <ul className="list-unstyled">
                  <li>
                    <NavLink className="links">Privacy Policy</NavLink>
                  </li>
                  <li>
                    <NavLink className="links">FAQ</NavLink>
                  </li>
                  <li>
                    <NavLink className="links">Help</NavLink>
                  </li>
                  <li>
                    <NavLink className="links">Disclaimer</NavLink>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="widget mb-4">
                <h3 className="heading text-capitalize mb-4">Contact</h3>
                <ContactInfo />
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row text-center">
            <p className="text">
              Copyright ©{year}. All Rights Reserved. — Designed with love by{" "}
              <Link to="/" className=" text-decoration-none text-black">
                Me
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
