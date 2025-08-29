import React from "react";
import home_image from "../img/home.png";

const Home = () => {
  return (
    <>
      <section id="home" className="relative bg-yellow-50">
        <div className="container">
          {/* blob 1 */}
          <div id="blob1" className="w-64 h-64 bg-gray-50 rounded-full blur-3xl -z-10 opacity-40 absolute right-0 bottom-0" />
          {/* blob 2 */}
          <div id="blob2" className="w-64 h-64 bg-gray-50 rounded-full blur-3xl -z-10 opacity-40 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          <div className="flex flex-col items-center gap-5 lg:flex-row">
            {/*------------- content ---------------*/}
            <div className="home__data w-full space-y-5 lg:w-1/2">
              <h1 className="text-amber-900">
                <span className="text-yellow-500">Hens</span> make a <br />
                positive
                <span className="text-yellow-500">impact</span> on <br />
                your farm
              </h1>
              <p className="text-amber-800 font-lobster">
                We provide the best quality hens and poultry products. Fresh
                eggs and healthy chickens delivered right to your doorstep.
              </p>
              <div className="flex flex-col gap-2 sm:flex-row md:gap-4 lg:pt-5 xl:pt-10">
                <button id="order-btn" className="btn">
                  <span>Order Now </span>
                  <i className="ri-shopping-cart-line" />
                </button>
                <button id="know-more-btn" className="btn btn_outline">
                  <span>Know More </span>
                  <i className="ri-more-line" />
                </button>
              </div>
              <p className="text-xs font-lobster text-amber-800">
                You will get 30-days free trial.
              </p>
              <div id="social-icons" className="flex items-center gap-5 text-lg lg:pt-10">
                <i className="  ri-facebook-fill text-amber-800 hover:text-yellow-500 duration-300 cursor-pointer" />
                <i className="ri-twitter-x-line text-amber-800 hover:text-yellow-500 duration-300 cursor-pointer text-base" />
                <i className="ri-instagram-line text-amber-800 hover:text-yellow-500 duration-300 cursor-pointer" />
                <i className="ri-linkedin-fill text-amber-800 hover:text-yellow-500 duration-300 cursor-pointer" />
              </div>
            </div>
            {/*------------- image --------------*/}
            <div className="w-full relative lg:w-1/2">
              <img src={home_image} alt="home_image" className="home__image" />

              {/*-- leaf --*/}
              <div className="absolute -top-10 right-0 opacity-30 xl:top-5 animate-movingY">
                <i className="ri-leaf-line text-6xl text-amber-700" />
              </div>
              {/*-- flower --*/}
              <div className="absolute bottom-0 left-0 opacity-30 xl:bottom-12 animate-rotating">
                <i className="ri-flower-line text-6xl text-amber-700" />
              </div>
              {/*-- plant --*/}
              <div className="hidden absolute -top-8 -left-5 opacity-30 lg:block animate-scalingUp">
                <i className="ri-plant-line text-6xl text-amber-700" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
