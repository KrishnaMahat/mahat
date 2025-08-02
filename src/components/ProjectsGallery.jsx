import React from 'react';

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

const ProjectGallery = () => {
  return (
    <section className="w-full py-20 px-4">
      <h2 className="text-2xl font-extrabold text-center text-white mb-16 tracking-wide">
        Our Projects
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
        {projects.map(({ id, title, description, images, url }) => (
          <a
            key={id}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative group p-4 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/5 backdrop-blur-sm overflow-hidden"
          >
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30 rounded-3xl"></div>

            {/* Text center on hover */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-40 px-4">
              <h3 className="text-xl font-bold text-white drop-shadow-lg">{title}</h3>
              <p className="text-sm text-white/80 mt-2">{description}</p>
            </div>

            {/* Swappable images */}
            <div className="relative w-full h-48 md:h-56 lg:h-64 z-10 rounded-2xl overflow-hidden cursor-pointer">
              {/* Image 2 - back image, comes front on hover */}
              <div
                className="
                  absolute top-[15%] left-[35%] w-[65%] h-full
                  transition-all duration-500 ease-in-out
                  group-hover:left-0 group-hover:z-20 z-10
                "
              >
                <img
                  src={images[1]}
                  alt={`${title} Image 2`}
                  className="w-full h-[85%] object-cover rounded-xl border border-white/10 shadow-md"
                />
              </div>

              {/* Image 1 - front image, moves back on hover */}
              <div
                className="
                  absolute top-0 left-0 w-[65%] h-full
                  transition-all duration-500 ease-in-out
                  group-hover:left-[35%] group-hover:z-10 z-20
                  shadow-lg
                "
              >
                <img
                  src={images[0]}
                  alt={`${title} Image 1`}
                  className="w-full h-[85%] object-cover rounded-xl border border-white/10"
                />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default ProjectGallery;
