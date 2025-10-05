import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";
import faqImg from "../assets/faq.png";
import faqImg2 from "../assets/FAQ.jpg";
const faqs = [
  {
    question: "What services does your company provide?",
    answer:
      "We provide web development, mobile app development, UI/UX design, and digital marketing services.",
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "Project timelines vary based on complexity, but typically range from 4 to 12 weeks.",
  },
  {
    question: "Do you provide post-launch support and maintenance?",
    answer:
      "Yes, we offer ongoing support, maintenance, and feature enhancements after launch.",
  },
  {
    question: "Can you redesign or update my existing website or app?",
    answer:
      "Absolutely! We specialize in redesigning and upgrading existing projects.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "We use React, Node.js, Express, MongoDB, TailwindCSS, and more modern stacks.",
  },
  {
    question: "How do we get started with your services?",
    answer:
      "You can contact us via email or phone, and we’ll schedule a free consultation.",
  },
  {
    question: "Do I need a developer to make future updates on my website?",
    answer:
      "Not always. We can build CMS-based solutions so you can manage content yourself.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 px-6 md:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">FAQ</h2>
          <p className="text-gray-600">Some questions people usually ask</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b pb-4">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center text-left font-semibold text-gray-800"
                >
                  {faq.question}
                  {openIndex === index ? (
                    <FiMinus className="text-xl" />
                  ) : (
                    <FiPlus className="text-xl" />
                  )}
                </button>
                {openIndex === index && (
                  <p className="mt-2 text-gray-600">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-center">
           <img
  src={faqImg2}
  alt="FAQ"
  width={500}   
  height={500}  
  className="shadow-lg rounded-tl-3xl rounded-br-3xl object-cover"
/>

          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
