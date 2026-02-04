import React from 'react';

// Define the interface for data items
interface DataItem {
  title: string;
  image: string;
  description: string;
}

const DataGallery: React.FC = () => {
  const dataItems: DataItem[] = [
    { title: "Wireless Channel", image: "https://picsum.photos/id/111/400/300", description: "Ray-tracing based CSI" },
    { title: "LiDAR Point Cloud", image: "https://picsum.photos/id/222/400/300", description: "360-degree dense scanning" },
    { title: "Depth Map", image: "https://picsum.photos/id/334/400/300", description: "High-precision depth estimation" },
    { title: "GNSS / GPS", image: "https://picsum.photos/id/444/400/300", description: "Accurate positioning data" },
    { title: "RGB Camera", image: "https://picsum.photos/id/555/400/300", description: "1080p high resolution imagery" },
    { title: "Radar", image: "https://picsum.photos/id/666/400/300", description: "Millimeter wave radar output" },
    { title: "Bounding Box", image: "https://picsum.photos/id/777/400/300", description: "3D annotations for objects" },
    { title: "IMU", image: "https://picsum.photos/id/888/400/300", description: "Inertial measurement unit data" },
  ];

  return (
    <div className="w-full">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900">Multimodal Data Involved</h2>
        <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
          Our dataset includes a wide variety of synchronized sensor data to support diverse research tasks in sensing and communication.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {dataItems.map((item, index) => (
          <div 
            key={index} 
            className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
          >
            <div className="relative overflow-hidden h-48 bg-slate-100">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
            <div className="p-4 text-center">
              <h3 className="text-lg font-bold text-slate-800 group-hover:text-teal-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DataGallery;