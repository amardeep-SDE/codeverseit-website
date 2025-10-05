import React from "react";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
const AboutUs = () => {
  return (
    <section className="w-7xl mx-auto bg-white py-16 px-6 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <p className="text-sm tracking-wider font-semibold text-gray-500">
            THE LARGEST BUSINESS EXPERT
          </p>
          <h1 className="text-4xl font-bold text-teal-700">ABOUT US</h1>
          <p className="text-gray-600 leading-relaxed">
            At Codeverse IT, we believe in the principles that drive excellence.
            We combine deep business expertise, technical proficiency, and
            comprehensive IT knowledge to deliver exceptional solutions tailored
            to your business needs.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We help you find your unique voice and brand identity—because your
            message to clients is crucial, and we understand that. Every second
            counts in business, and we ensure you make the most of it.
          </p>

          <button
            className="mt-4 px-6 py-3 bg-yellow-400 text-black font-semibold rounded-md shadow hover:bg-yellow-500 transition"
            aria-label="Explore more about us"
          >
            EXPLORE
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
          <div className="h-full">
            <img
              src={img1}
              alt="Team collaborating at work"
              className="w-full h-full object-cover rounded-lg shadow-md hover:scale-105 transition-transform"
            />
          </div>

          <div className="flex flex-col gap-4 h-full">
            <img
              src={img2}
              alt="Modern office workspace"
              className="w-full h-1/2 object-cover rounded-lg shadow-md hover:scale-105 transition-transform flex-1"
            />
            <img
              src={img3}
              alt="Business team in discussion"
              className="w-full h-1/2 object-cover rounded-lg shadow-md hover:scale-105 transition-transform flex-1"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
