import React from "react";
import backgroundImg from "../assets/Section.png"; // Background image path
import sideImg from "../assets/side-image.png"; // Replace with your right side image path

const BrochureSection = () => {
  return (
    <section className="relative w-full h-[500px] overflow-hidden flex">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <img
          src={backgroundImg}
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Side Image */}
      <div className="ml-auto h-full w-1/3 relative">
        <img
          src={sideImg}
          alt="Side"
          className="h-full w-full object-cover mt-8"
        />
      </div>
    </section>
  );
};

export default BrochureSection;
