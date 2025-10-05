import React from 'react';

const testimonials = [
  {
    name: 'jason',
    handle: '@victorfatanmi',
    content: 'Incredible attention to detail and smooth communication throughout. They brought our vision to life flawlessly.',
  },
  {
    name: 'john cena',
    handle: '@THEAWAZI',
    content: 'Incredible attention to detail and smooth communication throughout. They brought our vision to life flawlessly.',
  },
  {
    name: 'Teffy Billion Dollars',
    handle: '@legc_tola',
    content: 'The team delivered beyond our expectations — fast, reliable, and always on point with the latest tech solutions. Working with them was a game-changer for our business.',
  },
  {
    name: 'punk$',
    handle: '@TheRealTermz',
    content: 'I wan go baf but I can\'t. Because the team delivered beyond our expectations — fast, reliable, and always on point with the latest tech solutions. Working with them was a game-changer for our business.',
  },
  {
    name: 'khalil',
    handle: '@TheFisola',
    content: 'Professional, creative, and technically brilliant. Our site now loads faster and looks better than ever.',
  },
  {
    name: 'Riya',
    handle: '@RedWhinee',
    content: 'Super smooth process from start to finish. The site works beautifully on all devices.',
  },
  {
    name: 'Jeff hardy',
    handle: '@folasaade_daini',
    content: 'Professional, creative, and technically brilliant. Our site now loads faster and looks better than ever.',
  },
  {
    name: 'david',
    handle: '@_chilsom',
    content: 'Their design sense and technical expertise took our brand to the next level. Couldn’t be happier with the outcome.',
  },
];

const Testimonial = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h2 className="text-3xl font-bold text-center text-black-600 mb-2">
          What Our Clients Say About Us
        </h2>
        <h1 className="text-4xl font-bold text-center text-[#1DA1F2] mb-12">
          Testimonial
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-100 p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={`https://avatar.iran.liara.run/public/${index}`}
                  alt={testimonial.name}
                  className="rounded-full w-12 h-12"
                />
                <div>
                  <h4 className="text-md font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.handle}</p>
                </div>
              </div>
              <p className="mt-4 text-gray-700 text-sm">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
