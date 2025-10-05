import React from "react";
import ImageSlider from "../components/ImageSlider";

const Project = () => {
  return (
    <div className="py-10">
    <h4 className="text-center mb-4">From concept to code — our proudest builds</h4>
      <h2 className="text-center text-4xl font-bold mb-10 text-[#246163]">Our Projects</h2>
      <ImageSlider />
    </div>
  );
};

export default Project;
