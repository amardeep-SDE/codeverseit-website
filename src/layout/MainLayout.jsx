import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import AboutUs from "../pages/About";
import Project from "../pages/Project";
import Solutions from "../pages/Solutions";
import FAQ from "../pages/FAQ";
import Team from "../pages/Team";

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-1">
        <section id="home">
          <Hero />
        </section>
        <section id="about">
          <AboutUs />
        </section>
       
        {/* <section id="project">
          <Project />
        </section> */}
        <section id="solution">
          <Solutions />
        </section>
        <section id="faq">
          <FAQ />
        </section>
        <section id="team">
          <Team />
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default MainLayout;
