import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import { Folder, FolderKanban  } from 'lucide-react';
import ProjectModal from './ProjectModal';
import { motion } from 'framer-motion';

import mobile1 from '../assets/project/mobile1.png';
import mobile2 from '../assets/project/mobile2.png';
import webDev1 from '../assets/project/naati1.png';
import webDev2 from '../assets/project/naati2.png';
import before1 from '../assets/project/before1.png';
import before2 from '../assets/project/before2.png';
import mobileDev1 from '../assets/project/memer1.png';
import mobileDev2 from '../assets/project/memer2.png';
import aiMl1 from '../assets/project/readers1.png';
import aiMl2 from '../assets/project/readers2.png';
import cloud1 from '../assets/project/curio1.png';
import cloud2 from '../assets/project/curio2.png';

const stats = [
  { number: "15+", label: "Projects Completed" },
  { number: "5+", label: "Years Experience" },
  { number: "100%", label: "Client Satisfaction" }
];

const projects = [
  {
    id: 1,
    title: 'My Invoices - Track Purchases',
    description: 'AI Powered receipt tracker App',
    images: [mobile1, mobile2],
    url: 'https://myinvoices.mahat.au',
  },
  {
    id: 2,
    title: 'practicenaati.com.au',
    description: 'NAATI CCL AI Powered Mock Test',
    images: [webDev1, webDev2],
    url: 'https://practicenaati.com.au',
  },
  {
    id: 3,
    title: 'beforeyoupay.com.au',
    description: 'Financial Account Verification System',
    images: [before1, before2],
    url: 'https://beforeyoupay.com.au',
  },
  {
    id: 4,
    title: 'onlymemer.com',
    description: 'Meme Maker and Media App',
    images: [mobileDev1, mobileDev2],
    url: 'https://onlymemer.com',
  },
  {
    id: 5,
    title: 'readersnepal.com',
    description: 'Learning Management System',
    images: [aiMl1, aiMl2],
    url: 'https://readersnepal.com',
  },
  {
    id: 6,
    title: 'curiohomes.com.au',
    description: 'Architecture and Design Company',
    images: [cloud1, cloud2],
    url: 'https://curiohomes.com.au',
  },
];

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 800,
  slidesToShow: 2,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  arrows: false,
  responsive: [
    {
      breakpoint: 1024,
      settings: { slidesToShow: 2 },
    },
    {
      breakpoint: 768,
      settings: { slidesToShow: 1 },
    },
  ],
};

const textSliderSettings = {
  dots: false,
  infinite: true,
  speed: 8000,
  slidesToShow: 5,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 0,
  arrows: false,
  cssEase: 'linear',
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Hero = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="w-full mx-auto min-h-screen flex flex-col items-center justify-center px-6 py-16 gap-10">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 z-50 w-full py-4 transition-colors duration-300 ${
          isScrolled ? 'bg-[rgba(0,0,0,0.3)] shadow-md' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Left side: Logo + tagline stacked */}
          <div className="flex flex-col">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white drop-shadow-md cursor-pointer">
              Mahat.au
            </h1>
            <p className="text-lg text-gray-300 font-light mt-1">
              Tailormade <span className="text-white font-medium">solutions</span> in budget
            </p>
          </div>

          {/* Right side: Services / Keywords */}
          <div className="hidden md:block text-sm sm:text-md tracking-wide font-semibold text-white-400 uppercase relative text-right">
            <span className="relative z-10">
              API / Data Integration / Web & Mobile Apps / AI & ML
            </span>
          </div>
        </div>
      </nav>

      {/* Carousel Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        variants={fadeInUp}
        className="w-full px-4 max-w-7xl mx-auto mt-32"
      >
        <div className="flex justify-between items-center py-6 px-2">
          <span className="text-lg text-white font-semibold flex gap-1 items-center">
            <FolderKanban  className="w-5 h-5 mr-2" />
            Our Live Projects
          </span>
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center px-4 py-1 text-sm rounded cursor-pointer text-white shadow-lg transition-all duration-300 bg-purple-800 text-white hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 border border-white/20"
          >
            <Folder className="w-4 h-4 mr-2" />
            Explore
          </button>
        </div>

        {/* Image Slider */}
        <Slider {...sliderSettings}>
          {projects.map(({ id, title, description, images, url }) => (
            <div key={id} className="px-2">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group p-4 border border-white/10 rounded-3xl  hover:shadow-2xl transition-all duration-500 bg-transparent backdrop-blur-sm overflow-hidden h-full block"
              >
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30 rounded-3xl"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-40 px-4">
                  <h3 className="text-xl font-bold text-white drop-shadow-lg">{title}</h3>
                  <p className="text-sm text-white/80 mt-2">{description}</p>
                </div>

                <div className="relative w-full h-56 md:h-64 lg:h-72 z-10 rounded-2xl overflow-hidden cursor-pointer">
                  <div className="absolute top-[15%] left-[35%] w-[65%] h-full transition-all duration-500 ease-in-out group-hover:left-0 group-hover:z-20 z-10">
                    <img
                      src={images[1]}
                      alt={`${title} Image 2`}
                      className="w-full h-[85%] object-cover rounded-xl border border-white/10 shadow-md"
                    />
                  </div>
                  <div className="absolute top-0 left-0 w-[65%] h-full transition-all duration-500 ease-in-out group-hover:left-[35%] group-hover:z-10 z-20 shadow-lg">
                    <img
                      src={images[0]}
                      alt={`${title} Image 1`}
                      className="w-full h-[85%] object-cover rounded-xl border border-white/10"
                    />
                  </div>
                </div>
              </a>
            </div>
          ))}
        </Slider>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
        variants={fadeInUp}
        className="mt-16 grid grid-cols-3 sm:grid-cols-3 gap-8 text-center"
      >
        {stats.map(({ number, label }) => (
          <div key={label} className="p-6">
            <p className="text-3xl font-extrabold text-white/90">{number}</p>
            <p className="mt-2 text-white/60 font-medium">{label}</p>
          </div>
        ))}
      </motion.div>

      {/* Text-only slider below */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.5 }}
        variants={fadeInUp}
        className="mt-12 max-w-7xl mx-auto"
      >
        <Slider {...textSliderSettings}>
          {projects.map(({ id, title }) => (
            <div key={id} className="px-4">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setModalOpen(true);
                }}
                className="text-white cursor-pointer text-md font-semibold hover:text-purple-400 transition-colors duration-300 block text-center"
              >
                {title}
              </a>
            </div>
          ))}
        </Slider>
      </motion.div>

      <ProjectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
};

export default Hero;