import React from "react";
import smith from "../assets/smith.png";
import adnan from "../assets/adnan.png";
import anjali from "../assets/anjali.png";
import ganpat from "../assets/ganpat.png";
import javed from "../assets/javed.png";
import hemant from "../assets/hemant.png";
import deepak from "../assets/deepak.png";
import smith2 from "../assets/smith2.png";

const teamMembers = [
  { name: "Smith Stifn", role: "Director", image: smith },
  { name: "Adnan Khan", role: "Project Manager", image: adnan },
  { name: "Anjali Arora", role: "HR Manager", image: anjali },
  { name: "Ganpat", role: "Sr. React JS Developer", image: ganpat },
  { name: "Javed Ali", role: "Flutter Developer", image: javed },
  { name: "Hemant Jain", role: "Sr. Android Developer", image: hemant },
  { name: "Deepak Punia", role: "Jr. Node JS Developer", image: deepak },
  { name: "Smith Stifn", role: "Jr. React JS Developer", image: smith2 },
];

const Team = () => {
  return (
    <section className="py-12 px-6 md:px-16 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-sm text-gray-500 tracking-wide uppercase mb-2">
          Meet the minds behind the magic
        </p>
        <h2 className="text-3xl font-bold text-teal-600 mb-12">Our Team</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-20">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="relative rounded-xl pt-16 pb-6 shadow-lg"
              style={{
                backgroundColor: index % 2 === 0 ? "#DAF1FF" : "#1B3D3ED4",
                color: index % 2 === 0 ? "#1B3D3E" : "#FFFFFF",
              }}
            >
              <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-20 text-center">
                <h3 className="font-semibold text-lg">{member.name}</h3>
                <p className="text-sm">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
         <div className="mt-10 flex justify-center rounded-lg overflow-hidden w-max mx-auto gap-5">
          <button className="mr-2 bg-black text-white py-2 px-4">1</button>
          <button className="bg-black text-white py-2 px-4">2</button>
        </div>
      </div>
    </section>
  );
};

export default Team;
