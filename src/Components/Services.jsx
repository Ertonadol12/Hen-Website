import React from "react";

const Services = () => {
  return (
    <div
      id="services"
      className="services bg-amber-100 text-amber-700  flex items-center "
      style={{
        minHeight: "60vh",
        paddingBottom: "150px",
        paddingTop: "50px",
      }}
    >
      <div className="container w-full grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {/* card 1 */}
        <div className="service__card border border-amber-400 p-5 cursor-pointer rounded-md hover:shadow-2xl hover:-translate-y-1 duration-300 space-y-5">
          <div className="flex items-center gap-5">
            <i className="ri-truck-line text-3xl md:text-4xl xl:text-5xl"></i>
            <p className="md:text-lg font-bold text-amber-900">
              Fresh Egg <br />
              Delivery
            </p>
          </div>
          <p className="font-lobster text-amber-800">
            Daily fresh egg delivery from our free-range hens
          </p>
        </div>

        {/* card 2 */}
        <div className="service__card border border-amber-400 p-5 cursor-pointer rounded-md hover:shadow-2xl hover:-translate-y-1 duration-300 space-y-5">
          <div className="flex items-center gap-5">
            <i className="ri-customer-service-line text-3xl md:text-4xl xl:text-5xl"></i>
            <p className="md:text-lg font-bold text-amber-900">
              Poultry <br />
              Consulting
            </p>
          </div>
          <p className="font-lobster text-amber-800">
            Expert advice on hen care and poultry farming
          </p>
        </div>

        {/* card 3 */}
        <div className="service__card border border-amber-400 p-5 cursor-pointer rounded-md hover:shadow-2xl hover:-translate-y-1 duration-300 space-y-5">
          <div className="flex items-center gap-5">
            <i className="ri-plant-line text-3xl md:text-4xl xl:text-5xl"></i>
            <p className="md:text-lg font-bold text-amber-900">
              Healthy <br />
              Hens
            </p>
          </div>
          <p className="font-lobster text-amber-800">
            Naturally raised hens with no antibiotics or hormones
          </p>
        </div>

        {/* card 4 */}
        <div className="service__card border border-amber-400 p-5 cursor-pointer rounded-md hover:shadow-2xl hover:-translate-y-1 duration-300 space-y-5">
          <div className="flex items-center gap-5">
            <i className="ri-money-dollar-circle-line text-3xl md:text-4xl xl:text-5xl"></i>
            <p className="md:text-lg font-bold text-amber-900">
              Affordable <br />
              Pricing
            </p>
          </div>
          <p className="font-lobster text-amber-800">
            Competitive prices for quality poultry products
          </p>
        </div>
      </div>
    </div>
  );
};

export default Services;
