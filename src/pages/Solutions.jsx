import React from "react";
import { FiCode, FiSearch, FiPenTool, FiDollarSign, FiSmartphone, FiPieChart, FiCloud, FiPhone, FiUserPlus } from "react-icons/fi";
import ServiceCard from "../components/ServiceCard";

// Import images from assets
import webdevImg from "../assets/webdev.jpg";
import seoImg from "../assets/seo.jpg";
import uiuxImg from "../assets/uiux.jpg";
import ppcImg from "../assets/ppc.jpg";
import marketingImg from "../assets/marketing.jpg";
import hybridImg from "../assets/hybrid.jpg";
import cloudImg from "../assets/cloud.jpg";
import mobileImg from "../assets/mobile.jpg";
import leadgenImg from "../assets/leadgen.jpg";

const services = [
  {
    title: "Web Development & Designing",
    image: webdevImg,
    icon: <FiCode size={22} />,
    description: "We craft stunning, responsive websites that combine sleek design with flawless functionality.",
  },
  {
    title: "SEO",
    image: seoImg,
    icon: <FiSearch size={22} />,
    description: "Boost your online visibility with our tailored SEO strategies that drive traffic and increase conversions.",
  },
  {
    title: "UI/UX & Graphic Design",
    image: uiuxImg,
    icon: <FiPenTool size={22} />,
    description: "Designs that don’t just look good but also provide seamless experiences across all platforms.",
  },
  {
    title: "PPC Service",
    image: ppcImg,
    icon: <FiDollarSign size={22} />,
    description: "Maximize ROI with targeted pay-per-click campaigns designed to convert visitors into loyal customers.",
  },
  {
    title: "Digital Marketing",
    image: marketingImg,
    icon: <FiPieChart size={22} />,
    description: "We create tailored marketing strategies that connect with your audience and grow your brand.",
  },
  {
    title: "Hybrid Applications",
    image: hybridImg,
    icon: <FiSmartphone size={22} />,
    description: "Cross-platform apps built to deliver seamless user experiences on both Android and iOS.",
  },
  {
    title: "Cloud Services",
    image: cloudImg,
    icon: <FiCloud size={22} />,
    description: "Scalable and secure cloud solutions to modernize your business operations and improve efficiency.",
  },
  {
    title: "Mobile App Development",
    image: mobileImg,
    icon: <FiPhone size={22} />,
    description: "From concept to deployment, we build apps that engage users and drive business growth.",
  },
  {
    title: "Lead Generation Service",
    image: leadgenImg,
    icon: <FiUserPlus size={22} />,
    description: "We help you acquire qualified leads through result-driven strategies and automation.",
  },
];

const Solutions = () => {
  return (
    <section id="services" className="bg-white py-16 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-24">
      <div className="max-w-9xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-orange-500 text-xs sm:text-sm font-semibold uppercase tracking-wide">Our Services</h2>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mt-2 leading-snug">
          Customer Based Digital Solutions <br className="hidden sm:block" /> for Your Company
        </h1>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 mt-12 sm:mt-16">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              image={service.image}
              icon={service.icon}
              delay={index * 0.2}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
