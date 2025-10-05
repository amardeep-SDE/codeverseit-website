import React from "react";
import womanImage from "../assets/career-image.png";

const CareerSection = () => {
  return (
    <section className="relative bg-[#e1f3ff] py-16 overflow-hidden">
      {/* Top Edge SVG */}
      <div className="absolute top-0 left-0 w-full">
        <svg
          viewBox="0 0 1440 100"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            d="M0,96L60,85.3C120,75,240,53,360,53.3C480,53,600,75,720,80C840,85,960,75,1080,74.7C1200,75,1320,85,1380,90.7L1440,96V0H1380C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0H0Z"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between relative z-10">
        {/* Left Content */}
        <div className="md:w-1/2 space-y-4">
          <p className="uppercase text-sm tracking-widest text-gray-600">
            Career
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Build Your Future With Us
          </h2>
          <p className="text-gray-700">
            Join us and build what the world will use tomorrow
          </p>
          <p className="text-gray-600">
            At our company, we believe that great work starts with great people.
            We're always on the lookout for passionate, driven individuals who
            are ready to innovate, collaborate, and grow. Whether you're a
            developer, designer, or strategist, you'll find opportunities here
            to challenge yourself, work on exciting projects, and make a real
            impact. Join a team where your ideas are valued, your growth is
            supported, and your career journey truly matters.
          </p>
          <button className="bg-[#003f3f] text-white px-6 py-2 mt-4 rounded-md shadow-md hover:bg-[#002f2f] transition">
            Send Resume On Mail ID
          </button>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 mt-10 md:mt-0">
          <img
            src={womanImage}
            alt="Career woman"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>

      {/* Bottom Edge SVG */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg
          viewBox="0 0 1440 100"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            d="M0,0L60,10.7C120,21,240,43,360,42.7C480,43,600,21,720,16C840,11,960,21,1080,21.3C1200,21,1320,11,1380,5.3L1440,0V100H1380C1320,100,1200,100,1080,100C960,100,840,100,720,100C600,100,480,100,360,100C240,100,120,100,60,100H0Z"
          />
        </svg>
      </div>
    </section>
  );
};

export default CareerSection;
