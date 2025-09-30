import React from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const images = [
  "/assets/sol1.jpg",
  "/assets/seo.jpg",
  "/assets/uiux.jpg",
  "/assets/ppc.jpg",
  "/assets/digital.jpg",
];

const Project = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <Slider {...settings}>
        {images.map((img, idx) => (
          <div key={idx} className="px-3">
            <img
              src={img}
              alt={`Project ${idx + 1}`}
              className="rounded-xl shadow-lg object-cover w-full h-64"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Project;
