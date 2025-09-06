import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import LogoImg from "../../assets/images/brand-logo.png";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const location = useLocation();

  const menuItems = [
    { id: 1, label: "Web Development", path: "/services/web-development" },
    { id: 2, label: "App Development", path: "/services/app-development" },
    { id: 3, label: "Digital Marketing", path: "/services/digital-marketing" },
  ];

  useEffect(() => {
    console.log(scrolled);
    // const handleScroll = () => {
    //   window.scrollY > 70 ? setScrolled(true) : setScrolled(false);
    // };
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled]);

  const activeClass = ({ isActive }) =>
    isActive ? "nav-link px-0 active" : "nav-link px-0";
  // Check if any dropdown item is active
  const isDropdownActive = menuItems.some(
    (item) => item.path === location.pathname
  );
  return (
    <header
      className={`w-100 position-sticky top-0 z-3 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <nav className="navbar navbar-expand-lg navbar-light bg-white">
        <div className="container-fluid container-md">
          <NavLink className="navbar-brand p-0 text-decoration-none" to="/">
            <h2 className="display-6 m-0">
              <img src={LogoImg} alt="Logo" width={75} />
              Travisa
            </h2>
          </NavLink>
          <button
            className="navbar-toggler custom-toggler"
            type="button"
            onClick={() => setShowMenu(!showMenu)}
          >
            <div className={`hamburger ${showMenu ? "open" : ""}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
          <div
            className={`site-mobile-menu ${showMenu ? "show" : ""}`}
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-5">
              <li className="nav-item">
                <NavLink className={activeClass} to="/">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={activeClass} to="/about">
                  About
                </NavLink>
              </li>
              <li
                className="nav-item dropdown has-children"
                onMouseEnter={() => setShowMenu(true)}
                onMouseLeave={() => setShowMenu(false)}
              >
                <button
                  className={`nav-link dropdown-toggle ${
                    isDropdownActive ? "active" : " "
                  }`}
                >
                  Dropdown
                </button>
                <ul className={`dropdown-menu ${showMenu ? "show" : ""}`}>
                  {menuItems.map((item) => (
                    <li key={item.id}>
                      <NavLink className="dropdown-item" to={item.path}>
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="nav-item">
                <NavLink className={activeClass} to="/services">
                  Services
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={activeClass} to="/gallery">
                  Gallery
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={activeClass} to="/country">
                  Country
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={activeClass} to="/contact">
                  Contact us
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
