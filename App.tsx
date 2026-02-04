import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import DataGallery from './components/DataGallery';
import Citation from './components/Citation';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <section id="overview">
          <Hero />
        </section>

        <section id="introduction" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          <Introduction />
        </section>

        <section id="data-collection" className="bg-white py-16 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <DataGallery />
          </div>
        </section>

        <section id="citation" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          <Citation />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;