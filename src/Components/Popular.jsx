import React from 'react'
import cart1 from "../img/cart-1.png"
import cart2 from "../img/cart-2.png"
import cart3 from "../img/cart-3.png"
import cart4 from "../img/cart-4.png"

const Popular = () => {
  return (
    <section
      id="popular"
      className="bg-yellow-50 min-h-screen"
      style={{ paddingBottom: "150px" }}
    >
      <div className="popular__top flex flex-col items-center gap-3 text-center mb-40 pt-10">
        <h2 className="title">Your Choice Hen</h2>
        <p className="max-w-2xl text-amber-800">Follow instruction for more</p>
      </div>
      <div className="container w-full grid grid-cols-1 gap-x-8 gap-y-36 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 pb-20">
        {/* card 1 */}
        <div className="popular_card bg-amber-100 p-10 pt-24 rounded-md relative border border-amber-500">
          <img
            src={cart1}
            alt="popular_image"
            className="w-56 absolute -top-5 left-1/2 transform -translate-x-1/2 -translate-y-1/2 duration-500"
          />
          <p className="italic text-white">Gallus gallus domesticus</p>
          <h3 className="text-amber-700">Rhode Island Red</h3>
          <div className="text-yellow-500 text-xs py-3">
            <i className="ri-star-fill" />
            <i className="ri-star-fill" />
            <i className="ri-star-half-fill" />
            <i className="ri-star-line text-amber-300" />
            <i className="ri-star-line text-amber-300" />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-xl text-white">$10</p>
            <button className="bg-amber-700 px-2 py-1 rounded-sm text-xl text-yellow-500">
              <i className="ri-shopping-cart-fill" />
            </button>
          </div>
        </div>
        {/* card 2 */}
        <div className="popular_card bg-amber-100 p-10 pt-24 rounded-md relative border border-amber-200">
          <img
            src={cart2}
            alt="popular_image"
            className="w-56 absolute -top-5 left-1/2 transform -translate-x-1/2 -translate-y-1/2 duration-500"
          />
          <p className="italic text-white">Gallus gallus domesticus</p>
          <h3 className="text-amber-700">Plymouth Rock</h3>
          <div className="text-yellow-500 text-xs py-3">
            <i className="ri-star-fill" />
            <i className="ri-star-fill" />
            <i className="ri-star-half-fill" />
            <i className="ri-star-line text-amber-300" />
            <i className="ri-star-line text-amber-300" />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-xl text-white">$11</p>
            <button className="bg-amber-700 px-2 py-1 rounded-sm text-xl text-yellow-500">
              <i className="ri-shopping-cart-fill" />
            </button>
          </div>
        </div>
        {/* card 3 */}
        <div className="popular_card bg-amber-100 p-10 pt-24 rounded-md relative border border-amber-200">
          <img
            src={cart3}
            alt="popular_image"
            className="w-56 absolute -top-5 left-1/2 transform -translate-x-1/2 -translate-y-1/2 duration-500"
          />
          <p className="italic text-white">Gallus gallus domesticus</p>
          <h3 className="text-amber-700">Leghorn White</h3>
          <div className="text-yellow-500 text-xs py-3">
            <i className="ri-star-fill" />
            <i className="ri-star-fill" />
            <i className="ri-star-half-fill" />
            <i className="ri-star-line text-amber-300" />
            <i className="ri-star-line text-amber-300" />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-xl text-white">$15</p>
            <button className="bg-amber-700 px-2 py-1 rounded-sm text-xl text-yellow-500">
              <i className="ri-shopping-cart-fill" />
            </button>
          </div>
        </div>
        {/* card 4 */}
        <div className="popular_card bg-amber-100 p-10 pt-24 rounded-md relative border border-amber-200">
          <img
            src={cart4}
            alt="popular_image"
            className="w-56 absolute -top-5 left-1/2 transform -translate-x-1/2 -translate-y-1/2 duration-500"
          />
          <p className="italic text-white">Gallus gallus domesticus</p>
          <h3 className="text-amber-700">Sussex Speckled</h3>
          <div className="text-yellow-500 text-xs py-3">
            <i className="ri-star-fill" />
            <i className="ri-star-fill" />
            <i className="ri-star-half-fill" />
            <i className="ri-star-line text-amber-300" />
            <i className="ri-star-line text-amber-300" />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-xl text-white">$12</p>
            <button className="bg-amber-700 px-2 py-1 rounded-sm text-xl text-yellow-500">
              <i className="ri-shopping-cart-fill" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Popular