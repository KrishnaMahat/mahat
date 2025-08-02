import React, { useEffect, useRef, useState } from 'react';
import { Cpu, Link, Smartphone, Bot, Globe  } from 'lucide-react'; // import icons

// 4 Key Features Only
const features = [
  {
    icon: Cpu,
    title: 'API',
    desc: 'We design and develop robust, scalable APIs that ensure secure, seamless integration between your business systems.',
    points: ['REST & GraphQL APIs', 'Authentication & Security', 'Rate Limiting & Throttling'],
  },
  {
    icon: Link,
    title: 'Data Integration',
    desc: 'Our solutions unify diverse data sources into a cohesive framework, enabling real‑time analytics and smarter decision‑making.',
    points: ['ETL Pipelines', 'Real-time Sync', 'Data Warehousing'],
  },
  {
    icon: Smartphone,
    title: 'Web & Mobile Apps',
    desc: 'We craft innovative web and mobile applications that deliver exceptional user experiences and drive digital transformation.',
    points: ['Cross-platform Development', 'Performance Optimized', 'Custom UI/UX'],
  },
  {
    icon: Bot,
    title: 'AI & ML',
    desc: 'Leverage the power of artificial intelligence and machine learning to automate processes, extract insights, and stay ahead of the curve.',
    points: ['Model Training & Deployment', 'Predictive Analytics', 'Computer Vision & NLP'],
  },
];

// Hook to detect scroll into view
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

const FeatureCard = ({ icon: Icon, title, desc, points }) => {
  const ref = useRef(null);
  const isInView = useInView(ref);

  return (
    <div
      ref={ref}
      className={`bg-transparent rounded-xl p-5 border border-white/10 shadow-md shadow-black/30
        transform transition-transform duration-500 ease-in-out
        ${isInView ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
       hover:scale-105 hover:bg-black/20 cursor-pointer`}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-lg text-white drop-shadow flex items-center space-x-3">
          <Icon className="w-6 h-6 text-white" />
          <span>{title}</span>
        </h3>
        {/* Removed old icon box */}
      </div>
      <p className="text-white/90 mb-3 text-md">{desc}</p>
      <ul className="list-disc list-inside text-white/70 text-sm space-y-1">
        {points.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>
    </div>
  );
};

const Project = () => {
  return (
    <section className="max-w-7xl mx-auto min-h-screen flex flex-col items-center justify-center px-6">
      <h2 className="text-2xl font-extrabold text-center text-white mb-12 tracking-wide">
        Our Services
      </h2>

      <div className="w-full rounded-3xl border border-white/20 shadow-lg overflow-hidden">
        {/* Simulated browser header */}
        <div className="flex items-center justify-between px-6 py-3 bg-white/5 border-b border-white/20 rounded-t-3xl">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-300 rounded-full"></div>
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
          </div>
          <div className="flex-1 mx-4">
            <div className="flex gap-2 items-center bg-white/20 rounded-lg px-4 py-2 text-white text-sm font-mono select-none">
              <Globe  className="w-3 h-3"/> <span>https://mahat.au</span>
            </div>
          </div>
        </div>

        {/* Cards content */}
        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <FeatureCard key={idx} {...feature} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project;
