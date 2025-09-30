import React, { useState, useEffect } from "react";
import logo from "../assets/footer.png";

const Navbar = () => {
  const [active, setActive] = useState("#home");

  // Scroll se active link change karne ke liye
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["#home", "#about", "#solution", "#services", "#testimonial", "#faq", "#careers", "#contact"];
      const scrollPos = window.scrollY + 100; 

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.querySelector(sections[i]);
        if (section && scrollPos >= section.offsetTop) {
          setActive(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#home", label: "HOME" },
    { href: "#about", label: "PROJECTS" },
    { href: "#solution", label: "ABOUT US" },
    { href: "#services", label: "SERVICES" },
    { href: "#testimonial", label: "TESTIMONIAL" },
    { href: "#faq", label: "FAQ" },
    { href: "#careers", label: "CAREERS" },
    { href: "#contact", label: "CONTACT US" },
  ];

  return (
    <nav className="sticky top-0 left-0 w-full bg-[#1f3a3a] text-white z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8  flex justify-start items-center gap-6">
        {/* Logo */}
        <div className="flex items-center space-x-3 mr-10">
          <img src={logo} alt="Logo" className="h-24 w-24 object-contain" />
        </div>

        <ul className="hidden md:flex space-x-6 text-lg font-medium gap-5">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`transition hover:text-teal-300 ${
                  active === link.href ? "text-yellow-500" : "text-white"
                }`}
                onClick={() => setActive(link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
