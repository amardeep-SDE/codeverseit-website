import React from "react";
import { motion } from "framer-motion";

const ServiceCard = ({ title, description, image, icon, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group relative rounded-2xl overflow-hidden shadow-lg bg-white border border-gray-200 hover:shadow-2xl transition duration-500 w-full max-w-xs mx-auto"
    >
      <div className="relative h-60 p-2 overflow-hidden rounded-t-2xl">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500 rounded-lg"
        />
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white p-3 rounded-full border border-indigo-300 shadow-md z-10">
          <span className="text-indigo-600">{icon}</span>
        </div>
      </div>
      <div className="pt-10 pb-6 px-5 text-center space-y-2">
        <h3 className="text-lg font-bold text-gray-800 group-hover:text-indigo-600 transition">
          {title}
        </h3>
        <p className="text-sm text-gray-600">{description}</p>
        <a
          href="#"
          className="text-sm text-teal-700 font-medium hover:underline block mt-2"
        >
          View Services
        </a>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
