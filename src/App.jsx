import React from 'react';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Us from './components/Us';
import Contact from './components/Contact';

const App = () => {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center text-white overflow-x-hidden">
      {/* Global Background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-black via-purple-900 to-black overflow-hidden">
        {/* Stars */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(45)].map((_, i) => (
            <div
              key={i}
              className="w-1 h-1 bg-white rounded-full absolute animate-twinkle"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        {/* Floating blurred shapes */}
        <div className="absolute inset-0">
          <div className="absolute top-30 left-20 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute top-80 right-32 w-24 h-24 bg-white/10 rounded-full animate-bounce"></div>
          <div className="absolute bottom-32 left-1/4 w-16 h-16 bg-white/10 rounded-full animate-spin"></div>
        </div>
      </div>

      {/* Sections */}
      <div className="w-full mx-auto flex flex-col items-center gap-16">
        <Hero />
        <About />
        <Portfolio />
        <Us />
        <Contact />
      </div>

      {/* Twinkle animation keyframes */}
      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        .animate-twinkle {
          animation: twinkle 3s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default App;
