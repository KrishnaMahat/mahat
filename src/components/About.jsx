import React from 'react';
import { Activity, Clock, ShieldCheck, Cpu, Cloud, User, Target, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  return (
    <section className="w-full bg-black/20 backdrop-blur-lg py-40 flex flex-col items-center justify-center px-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Company Story and Mission/Vision */}
        <h1 className="text-2xl font-extrabold text-center text-white mb-12 tracking-wide">
         About Mahat.au
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            variants={fadeInUp}
          >

            <p className="text-md text-white/90 mb-6 leading-relaxed">
              Founded in 2019 and based in Adelaide, Mahat.au is a family-run software company delivering tailor-made digital solutions. We combine technical expertise with personalized service to help businesses transform ideas into impactful software. With a proven track record of successful projects, we’re committed to empowering clients through innovative technology and lasting partnerships.
            </p>

            <div className="flex flex-wrap gap-6">
              {[ 
                { icon: Activity, label: "Agile Development" },
                { icon: Clock, label: "24/7 Dedicated Support" },
                { icon: ShieldCheck, label: "Top-Notch Quality Assurance" },
                { icon: Cpu, label: "Innovative AI Solutions" },
                { icon: Cloud, label: "Seamless Cloud Integration" },
                { icon: User, label: "User-Centric Design" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center space-x-3">
                  <Icon className="w-5 h-5 text-white flex-shrink-0" />
                  <span className="text-white text-md font-semibold">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
            variants={fadeInUp}
            className="relative mt-12 lg:mt-0"
          >
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Mission Box */}
              <div className="flex-1 bg-transparent border border-white/50 rounded-2xl p-8 text-white flex flex-col justify-center">
                <h3 className="text-md font-bold mb-4 flex items-center space-x-3">
                  <Target className="w-5 h-5 text-white" />
                  <span>Our Mission</span>
                </h3>
                <p className="text-md opacity-90">
                  To empower businesses with innovative software solutions that drive growth, 
                  efficiency, and competitive advantage in the digital marketplace.
                </p>
              </div>

              {/* Vision Box */}
              <div className="flex-1 bg-white rounded-2xl p-6 shadow-xl flex flex-col justify-center">
                <h4 className="text-md font-bold text-gray-800 mb-2 flex items-center space-x-3">
                  <Eye className="w-5 h-5 text-gray-700" />
                  <span>Our Vision</span>
                </h4>
                <p className="text-gray-600 text-md">
                  To be the trusted software development partner that consistently delivers exceptional solutions focused on exceeding customer expectations and driving their success.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
