import React from "react";
import egg1 from "../img/egg-1.png";
import egg2 from "../img/egg-2.png";
import hen1 from "../img/hen-1.png";
import hen2 from "../img/hen-2.png";

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden min-h-screen bg-yellow-50"
      style={{ paddingBottom: "150px" }}
    >
      <div className="review__leaf absolute -top-8 -left-12 opacity-50">
        <img src={egg2} alt="egg_image" className="w-40 md:w-52 xl:w-64" />
      </div>

      <div className="about__leaf absolute -top-8 -right-12 opacity-50">
        <img src={egg1} alt="egg_image" className="w-40 md:w-52 xl:w-64" />
      </div>
      <div className="about__top flex flex-col items-center gap-3 text-center mb-10 md:mb-20 pt-10">
        <h2 className="title">About Us</h2>
        <p className="max-w-2xl text-amber-800">Follow instruction for more</p>
      </div>
      <div className="container space-y-10 xl:space-y-0 pb-20">
        {/* item 1 */}
        <div className="flex flex-col items-center lg:flex-row gap-5">
          {/* image */}
          <div className="about__item__1-img w-full lg:w-1/2">
            <img
              src={hen1}
              alt="image_about"
              className="w-full sm:w-2/3 lg:w-full xl:w-2/3 mx-auto"
            />
          </div>
          {/* content */}
          <div className="about__item__1-content w-full lg:w-1/2">
            <div className="space-y-5">
              <h3 className="title">
                Start your <span >poultry</span>{" "}
                <br />
                farm
              </h3>
              <p className="text-amber-800 font-lobster">
                We specialize in providing quality hens and poultry farming
                solutions. Our expertise helps farmers establish successful hen
                farms with proper care techniques and sustainable practices.
              </p>
            </div>
          </div>
        </div>
        {/* item 2 */}
        <div className="flex flex-col items-center lg:flex-row-reverse gap-5">
          {/* image */}
          <div className="about__item__2-img w-full lg:w-1/2">
            <img
              src={hen2}
              alt="image_about"
              className="w-full sm:w-2/3 lg:w-full xl:w-2/3 mx-auto"
            />
          </div>
          {/* content */}
          <div className="about__item__2-content w-full lg:w-1/2">
            <div className="space-y-5">
              <h3 className="title">
                Partner with us <br />
                <span >grow your</span>
                poultry business
              </h3>
              <p className="text-amber-800 font-lobster">
                From small backyard coops to large commercial operations, we
                provide the knowledge and resources needed for successful
                poultry farming. Our team will guide you through every step of
                the process.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
