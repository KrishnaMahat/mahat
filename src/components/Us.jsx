import React, { useEffect, useRef, useState } from "react";
import { Mail, Phone, ExternalLink } from "lucide-react";

import deepak from "../assets/deepak.jpg";
import krishna from "../assets/krishna.png";

const developers = [
  {
    id: 1,
    name: "Deepak Mahat",
    email: "deepak@mahat.au",
    phone: "0423528740",
    role: "Software Engineer & IT Consultant",
    imgSrc: deepak,
    linkedinUrl: "https://deepak.mahat.au",
  },
  {
    id: 2,
    name: "Krishna Mahat",
    email: "krishna@mahat.au",
    phone: "0493517297",
    role: "Web Application Engineer",
    imgSrc: krishna,
    linkedinUrl: "https://www.linkedin.com/in/krishna-mahat-0b6406113",
  },
];

// Hook for scroll animation trigger
function useInView(ref) {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => ref.current && observer.unobserve(ref.current);
  }, [ref]);

  return isInView;
}

const DeveloperCard = ({ dev }) => {
  const ref = useRef(null);
  const isInView = useInView(ref);

  return (
    <div
    ref={ref}
    className={`bg-transparent rounded-2xl border border-white/20 shadow-lg p-8 flex flex-col items-center text-center
        transform transition-transform duration-500 ease-in-out
        ${isInView ? "scale-100 opacity-100" : "scale-95 opacity-0"}
        hover:scale-105 hover:bg-black/20 cursor-pointer w-full`}
    >

      <img
        src={dev.imgSrc}
        alt={dev.name}
        className="w-28 h-28 rounded-full object-cover mb-5"
        style={dev.id === 1 ? { transform: "scaleX(-1)" } : {}}
      />
      <h3 className="text-2xl font-semibold text-gray-100 mb-2">{dev.name}</h3>

      <p className="text-gray-300 mb-4">{dev.role}</p>

      <div className="flex justify-center space-x-8 text-gray-300 text-sm mb-6">
        <div className="flex items-center space-x-2">
          <Mail className="w-5 h-5 text-purple-400" />
          <span>{dev.email}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Phone className="w-5 h-5 text-purple-400" />
          <span>{dev.phone}</span>
        </div>
      </div>

      <a
        href={dev.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center px-6 py-2 bg-purple-900 text-white text-sm rounded-lg font-semibold hover:bg-purple-600 transition border border-white/20"
      >
        <ExternalLink className="w-4 h-4 mr-2" /> Know More
      </a>
    </div>
  );
};

const Us = () => {
  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-black/20 backdrop-blur-lg ">
      <h1 className="text-2xl font-extrabold text-center text-white tracking-wide">
        Our Team
      </h1>

      <div className="w-full max-w-7xl p-6">
        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {developers.map((dev) => (
            <DeveloperCard key={dev.id} dev={dev} />
          ))}
        </div>

        <p className="text-center max-w-3xl mx-auto text-gray-300 text-md mt-12">
          We bring over 15 years of professional expertise in software engineering,
          ensuring your projects are delivered with the highest quality and within
          a budget that fits your needs.
        </p>
      </div>
    </section>
  );
};

export default Us;
