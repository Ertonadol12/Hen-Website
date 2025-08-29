import React from 'react';
import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Home from './Home.jsx';
import Services from './Services.jsx';
import About from './About.jsx';
import Popular from './Popular.jsx';
import Review from './Review.jsx';
import Footer from './Footer.jsx';

import "./App.css";

import { Autoplay, Pagination } from 'swiper/modules';
import Swiper from 'swiper';
import ScrollReveal from 'scrollreveal';

import 'swiper/css';
import 'swiper/css/pagination';

// Create a custom hook to handle initialization
function useInitializeEffects() {
  const location = useLocation();

  useEffect(() => {
    // Initialize Swiper only if the element exists
    const initializeSwiper = () => {
      const swiperElement = document.querySelector(".swiper");
      if (swiperElement && !swiperElement.swiper) {
        new Swiper(".swiper", {
          modules: [Autoplay, Pagination],
          speed: 400,
          spaceBetween: 30,
          autoplay: {
            delay: 3000,
            disableOnInteraction: false,
          },
          pagination: {
            el: ".swiper-pagination",
            clickable: true,
          },
          grabCursor: true,
          breakpoints: {
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          },
        });
      }
    };

    // Initialize ScrollReveal with safe selectors
    const initializeScrollReveal = () => {
      const sr = ScrollReveal({
        origin: "top",
        distance: "60px",
        duration: 2500,
        delay: 300,
        reset: true,
      });

      // Only reveal elements that exist on the current page
      const selectors = [
        '.home__data', '.home__image', '.service__card',
        '.about__item__1-img', '.about__item__1-content',
        '.about__item__2-img', '.about__item__2-content',
        '.popular_card', '.review__swiper'
      ];

      const existingSelectors = selectors.filter(selector =>
        document.querySelector(selector)
      );

      if (existingSelectors.length > 0) {
        sr.reveal(existingSelectors.join(', '), {
          interval: 200
        });
      }
    };

    // Small delay to ensure DOM is ready
    setTimeout(() => {
      initializeSwiper();
      initializeScrollReveal();
    }, 100);
  }, [location.pathname]); // Re-run when route changes
}

// Main App component
const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}


// Separate component to use the useLocation hook
const AppContent = () => {
  useInitializeEffects(); // Use our custom hook

  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<>
          <Home />
          <div className="min-h-screen">
            <Services />
          </div>
        </>} />
        <Route path="/about" element={<div className="min-h-screen"><About /></div>} />
        <Route path="/popular" element={<div className="min-h-screen"><Popular /></div>} />
        <Route path="/review" element={<div className="min-h-screen"><Review /></div>} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;