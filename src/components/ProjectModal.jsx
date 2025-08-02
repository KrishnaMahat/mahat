import React from 'react';
import { X } from 'lucide-react'; // optional: for close icon
import ProjectGallery from './ProjectsGallery';

const ProjectModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] bg-black/10 backdrop-blur-lg flex items-center justify-center px-6">
      <div
        className="bg-white/5 rounded-2xl shadow-2xl w-full max-w-6xl h-[90vh] overflow-y-auto relative p-6 hide-scrollbar  border border-white/20"
        style={{
          scrollbarWidth: 'none', // Firefox
          msOverflowStyle: 'none', // IE 10+
        }}
      >
        {/* Hide scrollbar for Chrome, Safari and Opera */}
        <style>
          {`
            .hide-scrollbar::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-red-500 cursor-pointer"
          aria-label="Close modal"
        >
          <X size={28} />
        </button>

        <ProjectGallery />
      </div>
    </div>
  );
};

export default ProjectModal;
