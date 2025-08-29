import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./App.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    setIsMenuOpen(false);
    navigate(path);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const scrollHeader = () => {
      const header = document.getElementById("navbar");
      if (window.scrollY >= 50) {
        header.classList.add("border-b", "border-yellow-300");
      } else {
        header.classList.remove("border-b", "border-yellow-300");
      }
    };

    // Add scroll event listener
    window.addEventListener("scroll", scrollHeader);

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener("scroll", scrollHeader);
    };
  }, []); // Empty dependency array means this runs once on mount

  return (
    <header id="navbar" className="bg-amber-900 fixed w-full top-0 left-0 z-50">
      <nav className="container flex items-center justify-between h-16 sm:h-20">
        {/* Logo */}
        <h1 className="text-3xl font-lobster text-yellow-100">
          HappyHens.
        </h1>

        {/* Navigation Menu */}
        <div
          id="nav-menu"
          className={`absolute top-0 left-[-100%] min-h-[80vh] w-full bg-amber-800/80 backdrop-blur-sm flex items-center justify-center duration-300 overflow-hidden lg:static lg:min-h-fit lg:bg-transparent lg:w-auto ${
            isMenuOpen ? "left-[0]" : ""
          }`}
        >
          <ul className="flex flex-col items-center gap-8 lg:flex-row">
            <li>
              <button
                className="nav-link"
                onClick={() => handleNavigation("/")}
              >
                Home
              </button>
            </li>
            <li>
              <button
                className="nav-link"
                onClick={() => handleNavigation("/about")}
              >
                About
              </button>
            </li>
            <li>
              <button
                className="nav-link"
                onClick={() => handleNavigation("/popular")}
              >
                Popular
              </button>
            </li>
            <li>
              <button
                className="nav-link"
                onClick={() => handleNavigation("/review")}
              >
                Review
              </button>
            </li>
          </ul>
        </div>

        {/* Mobile menu button */}
        <button
         id="menu-button"
          className=" text-white text-2xl lg:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <i className="ri-close-line"></i>
          ) : (
            <i className="ri-menu-line"></i>
          )}
        </button>
      </nav>
    </header>
  );
};

export default Header;
