import React from "react";
import ShippingIntro from "./ShippingIntro";
import left_img from '../assets/left_img.png'
import right_img from '../assets/right_img.png';   

const ShippingHighlight = () => {
  return (
    <>
      <section className="mx-auto bg-[#e1e6e8] py-16 px-4 relative flex justify-center items-center overflow-hidden">
        <img
          src={left_img}
          alt="Left Decoration"
          className="absolute left-0 top-1/2 -translate-y-1/2 hidden md:block w-40"
        />
        <img
          src={right_img}
          alt="Right Decoration"
          className="absolute right-0 top-1/2 -translate-y-1/2 hidden md:block w-40"
        />


        <div className="text-center max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Next Day Shipping is <br /> our{" "}
            <span className="text-purple-700">“Sweet Spot.”</span>
          </h2>
          <button className="bg-purple-700 text-white px-6 py-3 rounded-full font-semibold hover:bg-purple-800 transition inline-flex items-center gap-2">
            Get Started
            <span className="text-xl">→</span>
          </button>
        </div>
      </section>
    </>
  );
};

export default ShippingHighlight;
