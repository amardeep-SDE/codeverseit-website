import React, { useState } from "react";

// Import images from src/assets
import image1 from "../assets/image1.jpg";
import image2 from "../assets/image2.jpg";
import image3 from "../assets/image3.jpg";

const ImageSlider = () => {
  const images = [
    { id: 1, src: image1, alt: "Image 1" },
    { id: 2, src: image2, alt: "Image 2" },
    { id: 3, src: image3, alt: "Image 3" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="relative flex items-center justify-center">
      {/* Left Arrow */}
      <button
        className="absolute left-2 px-2 py-1 bg-black text-white"
        onClick={handlePrev}
      >
        &lt;
      </button>

      {/* Image Slider */}
      <div className="w-full flex justify-center gap-2">
        {/* Left Image */}
        <div className="w-1/4">
          <img
            src={images[(currentIndex - 1 + images.length) % images.length].src}
            alt="Left"
            className="object-cover w-full h-full"
          />
        </div>

        {/* Center Image */}
        <div className="w-1/2 relative">
          <img
            src={images[currentIndex].src}
            alt="Center"
            className="object-cover w-full h-full"
          />
          {/* Overlay Text */}
          <div className="absolute bottom-10 w-full text-center">
            <h3 className="text-white text-xl font-semibold  bg-opacity-60 inline-block px-4 py-1">
              WEB DEVELOPMENT & DESIGNING
            </h3>
          </div>

          {/* Dots */}
          <div className="absolute bottom-2 w-full flex justify-center gap-1">
            {[0, 1, 2, 3].map((dot, index) => (
              <span
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index === currentIndex % 4 ? "bg-white" : "bg-gray-400"
                }`}
              ></span>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="w-1/4">
          <img
            src={images[(currentIndex + 1) % images.length].src}
            alt="Right"
            className="object-cover w-full h-full"
          />
        </div>
      </div>

      {/* Right Arrow */}
      <button
        className="absolute right-2 px-2 py-1 bg-black text-white"
        onClick={handleNext}
      >
        &gt;
      </button>
    </div>
  );
};

export default ImageSlider;
