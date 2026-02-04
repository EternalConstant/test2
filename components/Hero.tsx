import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-slate-900 overflow-hidden h-[500px] flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-40"
          src="https://picsum.photos/id/1033/1920/1080" 
          alt="Dataset visualization background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 drop-shadow-lg">
          Project <span className="text-teal-400">Name</span> Here
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-xl text-slate-200 font-light leading-relaxed">
          A Large-Scale Open-Source Dataset for Multimodal Sensing and Communication Research.
          Designed for next-generation autonomous systems.
        </p>
        
        <div className="mt-10 flex justify-center gap-4">
          <button className="px-8 py-3 border border-transparent text-base font-medium rounded-full text-teal-900 bg-teal-400 hover:bg-teal-300 md:py-4 md:text-lg md:px-10 transition-colors shadow-lg shadow-teal-500/20">
            Read the Paper
          </button>
          <button className="px-8 py-3 border border-white text-base font-medium rounded-full text-white hover:bg-white/10 md:py-4 md:text-lg md:px-10 transition-colors backdrop-blur-sm">
            View Scenarios
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;