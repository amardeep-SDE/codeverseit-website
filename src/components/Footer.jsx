import React from "react";
import {
  FaTwitter,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { Globe } from "lucide-react";
import img from "../assets/footer.png";

const Footer = () => {
  return (
   <footer className="bg-[#0b3b3b] text-gray-200 py-10 px-6 sm:px-10 md:px-16">
      {/* Top Grid Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-center sm:text-left">
        {/* Services */}
        <div>
          <h3 className="font-semibold text-white mb-4 uppercase tracking-wide">
            Services
          </h3>
          <h3 className="font-semibold text-white mb-4">services</h3>
          <ul className="space-y-2 text-sm">
            <li>Home</li>
            <li>About Us</li>
            <li>Our Projects</li>
            <li>Our Services</li>
            <li>Testimonial</li>
            <li>Contact Us</li>
            <li>FAQ</li>
            <li>Our Team</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li>About us</li>
            <li>Careers 🚀</li>
          </ul>
        </div>

        <img
          src={img}
          alt="Codeverse"
          className="w-40 filter brightness-0 invert"
        />

        <p className="text-sm leading-relaxed">
          Concept Softworks is a software company, we develop custom built
          software for clients – covering everything from financial institutions
          & medical companies all the way to tech companies and government
          organizations.
        </p>
      </div>

      <div className="border-t border-gray-600 my-6"></div>

      <div className="flex flex-col md:flex-row justify-center gap-24 items-center text-sm">
        <div className="flex flex-col md:flex-row justify-between items-center w-full md:w-auto gap-6">
          <div className="flex gap-4 mb-4 md:mb-0">
            <FaTwitter />
            <FaFacebookF />
            <FaLinkedinIn />
            <FaInstagram />
            <FaYoutube />
          </div>

          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Globe size={16} /> <span>EN</span>
            <span>© 2023 codeverse</span>
          </div>
        </div>
        <div className="flex gap-6">
          <a href="#">Privacy Policy</a>
          <a href="#">Manage Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
