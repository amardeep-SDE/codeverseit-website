import React from "react";
import heroImage from "../assets/hero.png";

const Hero = () => {
  return (
    <section className="relative bg-[#1f3a3a] text-white rounded-b-3xl overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col-reverse md:flex-row items-center">
        {/* Left Content */}
        <div className="md:w-1/2 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-yellow-400 font-semibold">
            <span>⭐️⭐️⭐️⭐️⭐️</span>
            <span className="text-white text-sm">(4.1 star google ratings)</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Build The <span className="text-yellow-500">Future</span> <br />
            Of Software <br />
            With Us <span className="text-yellow-500">{'{}'}</span>
          </h1>
          <p className="text-gray-200 mt-2">
            Top-Quality Solutions to Elevate Your Business
          </p>
          <button className="bg-yellow-500 text-white px-6 py-3 rounded-lg mt-4 w-max hover:bg-yellow-600 transition">
            Contact Us
          </button>
        </div>

        {/* Right Image with Circle Background */}
        <div className="md:w-1/2 flex justify-center mb-8 md:mb-0 relative">
          {/* Light circle behind image */}
          <div className="absolute top-1/3 left-[38%] transform -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-[#457e7e] rounded-full z-0 opacity-50"></div>
          
          <img
            src={heroImage}
            alt="Hero"
            className="w-72 md:w-[600px] rounded-lg relative z-10"
          />
        </div>
      </div>
      {/* Decorative Circle */}
      <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 w-40 h-40 border-4 border-blue-500 rounded-full opacity-50"></div>
    </section>
  );
};

export default Hero;
