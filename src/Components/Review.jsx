import React from "react";
import egg1 from "../img/egg-1.png";
import egg2 from "../img/egg-2.png";
import review1 from "../img/review-1.webp";
import review2 from "../img/review-2.jpg";
import review3 from "../img/review-3.jpg";
import review4 from "../img/review-4.webp";

const Review = () => {
  return (
    <section
      id="review"
      className="relative mb-20 md:mb-28 overflow-hidden min-h-screen bg-yellow-50"
    >
      <div className="review__leaf absolute -top-8 -left-12 opacity-50">
        <img src={egg2} alt="egg_image" className="w-40 md:w-52 xl:w-64" />
      </div>
      <div className="about__leaf absolute -top-8 -right-12 opacity-50">
        <img src={egg1} alt="leaf_image" className="w-40 md:w-52 xl:w-64" />
      </div>
      <div className="review__top flex flex-col items-center gap-3 text-center mb-10 md:mb-20 pt-10">
        <h2 className="title">Customer Review</h2>
        <p className="max-w-2xl text-amber-800">Follow instruction for more</p>
      </div>
      <div className="review__swiper container pb-20">
        <div className="swiper py-12">
          <ul className="swiper-wrapper">
            <li className="swiper-slide">
              <div className="swipes flex flex-col gap-5 bg-amber-100 rounded-md p-6 border border-amber-200">
                <p className="font-lobster text-amber-800">
                  HappyHens helped my school garden grow with healthy hens and
                  expert guidance too—such a great experience.
                </p>
                <div className="flex items-center">
                  <img
                    src={review1}
                    alt="review_image"
                    className="w-12 h-12 rounded-full"
                  />
                </div>
                <div className="ml-2">
                  <p className="text-yellow-500 uppercase">
                    Haile Gebrselassie
                  </p>
                  <p className="text-white">Athlete</p>
                </div>
                <i className="ri-double-quotes-r text-4xl ml-auto text-white" />
              </div>
            </li>
            <li className="swiper-slide">
              <div className="swipes flex flex-col gap-5 bg-amber-100 rounded-md p-6 border border-amber-200">
                <p className="font-lobster text-amber-800">
                  HappyHens gave me strong egg sales and trained my staff with
                  great professionalism and friendly care.
                </p>
                <div className="flex items-center">
                  <img
                    src={review2}
                    alt="review_image"
                    className="w-12 h-12 rounded-full"
                  />
                </div>
                <div className="ml-2">
                  <p className="text-yellow-500 uppercase">Zeritu Kebede</p>
                  <p className="text-white">Artist</p>
                </div>
                <i className="ri-double-quotes-r text-4xl ml-auto text-white" />
              </div>
            </li>
            <li className="swiper-slide">
              <div className="swipes flex flex-col gap-5 bg-amber-100 rounded-md p-6 border border-amber-200">
                <p className="font-lobster text-amber-800">
                  HappyHens made my hobby joyful with friendly support and
                  top-notch poultry care every step of the way.
                </p>
                <div className="flex items-center">
                  <img
                    src={review3}
                    alt="review_image"
                    className="w-12 h-12 rounded-full"
                  />
                </div>
                <div className="ml-2">
                  <p className="text-yellow-500 uppercase">Helen Mesfin</p>
                  <p className="text-white">journalist</p>
                </div>
                <i className="ri-double-quotes-r text-4xl ml-auto text-white" />
              </div>
            </li>
            <li className="swiper-slide">
              <div className="swipes flex flex-col gap-5 bg-amber-100 rounded-md p-6 border border-amber-200">
                <p className="font-lobster text-amber-800">
                  HappyHens delivers fresh eggs daily with reliable service and
                  unbeatable consistency I can trust.
                </p>
                <div className="flex items-center">
                  <img
                    src={review4}
                    alt="review_image"
                    className="w-12 h-12 rounded-full"
                  />
                </div>
                <div className="ml-2">
                  <p className="text-yellow-500 uppercase">Tewodros Kassahun</p>
                  <p className="text-white">Musician</p>
                </div>
                <i className="ri-double-quotes-r text-4xl ml-auto text-white" />
              </div>
            </li>
          </ul>
          <div className="swiper-pagination" />
        </div>
      </div>
    </section>
  );
};

export default Review;
