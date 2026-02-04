import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const Introduction: React.FC = () => {
  const features = [
    "161,400 frames collected across 4 virtual towns.",
    "16 communication scenarios and 3 weather conditions.",
    "Comprehensive modalities: Channel, LiDAR, RGB, Depth, IMU, Radar.",
    "100 Hz sampled channel for diverse high-speed applications.",
    "Full flexibility and extensibility via configuration files.",
    "Unified resource for V2X communication and perception."
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-12 items-center">
      {/* Left Content */}
      <div className="lg:w-1/2 space-y-6">
        <div className="inline-block px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-sm font-semibold mb-2">
          About the Dataset
        </div>
        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          What is <span className="text-teal-600">This Project?</span>
        </h2>
        <p className="text-lg text-slate-600 leading-relaxed">
          This is a large-scale open-source dataset designed for advanced research.
          Generated through an integrated pipeline, it offers high-fidelity sensor data synchronized with communication channels.
        </p>
        
        <ul className="space-y-4 mt-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <CheckCircle2 className="h-6 w-6 text-teal-500 flex-shrink-0 mt-0.5 mr-3" />
              <span className="text-slate-700">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right Image Grid */}
      <div className="lg:w-1/2 w-full">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4 transform translate-y-8">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-xl transition-shadow duration-300">
              <img 
                src="https://picsum.photos/id/10/400/300" 
                alt="Scenario 1" 
                className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-xl transition-shadow duration-300">
              <img 
                src="https://picsum.photos/id/16/400/300" 
                alt="Scenario 2" 
                className="w-full h-32 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-xl transition-shadow duration-300">
              <img 
                src="https://picsum.photos/id/54/400/300" 
                alt="Scenario 3" 
                className="w-full h-32 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-xl transition-shadow duration-300">
              <img 
                src="https://picsum.photos/id/76/400/300" 
                alt="Scenario 4" 
                className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Introduction;