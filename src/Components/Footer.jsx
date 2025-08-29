import React from "react";
import { Link } from "react-router-dom";

import "./App.css";

import logo from "../img/footer-logo.png";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="bg-gray-400 text-amber-900 pt-20  pb-10 md:pt-28 relative"
    >
      {/* newsletter */}
      <div
        id="news-container"
        className="container text-amber-900 absolute   top-0  right-0 left-0 -translate-y-1/2"
      >
        <div className="news  px-10 pt-5 pb-10 border border-amber-600 space-y-5 rounded-md text-white">
          <h3>
            <span className="text-yellow-200">Subscribe</span> to our newsletter
          </h3>
          <div className="flex flex-col md:flex-row gap-1">
            <input
              type="email"
              placeholder="Your Email Address"
              className="w-full px-5 py-3 text-gray-900 rounded-md outline-none"
            />
            <button
              id="subscribe-button"
              className="flex items-center justify-center gap-1 bg-amber-900 px-5 py-3 rounded-md hover:opacity-80 duration-300 text-white"
            >
              <span>Subscribe</span>
              <i className="ri-send-plane-2-fill text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* social icon */}
      <div className="footer__icon container  mt-16 mb-10 relative h-1">

        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="text-lg text-center space-x-2 px-4 py-2 rounded-full text-amber-900">
            <i className="ri-facebook-fill hover:text-yellow-400 duration-300 cursor-pointer" />
            <i className="ri-twitter-x-line hover:text-yellow-400 duration-300 cursor-pointer text-base" />
            <i className="ri-instagram-line hover:text-yellow-400 duration-300 cursor-pointer" />
            <i className="ri-linkedin-fill hover:text-yellow-400 duration-300 cursor-pointer" />
          </div>
        </div>
      </div>
      {/* content */}
      <div className="footer__content container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 text-center md:text-start">
        {/* item 1 */}
        <div>
          <div className="text-7xl text-amber-700 text-center inline-block">
            <img src={logo} alt="footer_logo" />
            <p className="font-lobster text-xl sm:text-2xl">HappyHens.</p>
          </div>
        </div>
        {/* item 2 */}
        <div>
          <p className="mb-5 font-bold text-xl">Quick Link</p>
          <div className="flex flex-col gap-1">
            <Link to="/" className="hover:text-amber-700">
              Home
            </Link>
            <Link to="/about" className="hover:text-amber-700">
              About
            </Link>
            <Link to="/popular" className="hover:text-amber-700">
              Popular
            </Link>
            <Link to="/review" className="hover:text-amber-700">
              Review
            </Link>
          </div>
        </div>
        {/* item 3 */}
        <div>
          <p className="mb-5 font-bold text-xl">Popular Services</p>
          <div className="flex flex-col gap-1">
            <a href="#" className="hover:text-yellow-500">
              Egg Delivery
            </a>
            <a href="#" className="hover:text-yellow-500">
              Hen Sales
            </a>
            <a href="#" className="hover:text-yellow-500">
              Poultry Consulting
            </a>
            <a href="#" className="hover:text-yellow-500">
              Farm Setup
            </a>
          </div>
        </div>
        {/* item 4 */}
        <div>
          <p className="mb-5 font-bold text-xl">Contact Us</p>
          <div className="flex flex-col gap-1">
            <a href="#tel:+251928252850" className="hover:text-amber-700">
              +251 928 252 850
            </a>
            <a
              href="#mailto:ermiaskokeb9@gmail.com"
              className="hover:text-amber-700"
            >
              ermiaskokeb9@gmail.com
            </a>
            <br />
            <p>5678 Arara , Addis Tech District, Codeville 1000, Ethiopia</p>
          </div>
        </div>
      </div>
      {/* copyright */}
      <div className="copy__right container">
        <p className="text-center  mt-10 opacity-70">
          Copyright © 2025 <span className="italic">HappyHens</span>. All rights
          reserved.
        </p>
      </div>

      {/* Scroll Up */}
      <a
        href="#"
        className="fixed right-4 -bottom-1/2 bg-amber-700 shadow-sm inline-block px-3 py-1 md:px-4 md:py-2 rounded-md text-lg z-50 hover:-translate-y-1 duration-300 text-white"
        id="scroll-up"
      >
        <i className="ri-arrow-up-line" />
      </a>
    </footer>
  );
};

export default Footer;
