import React from 'react';

const Home = () => {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="home" className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-cover bg-center h-screen overflow-hidden" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
        <div className="relative z-10 flex items-center justify-center h-full text-center text-white px-4">
          <div className="max-w-4xl mx-auto animate-fade-in-up">
            <h1 className="text-6xl md:text-8xl font-extrabold mb-6 tracking-tight leading-tight">
              Elevate Your Style
            </h1>
            <p className="text-xl md:text-2xl mb-10 font-light opacity-90">
              Discover timeless elegance and contemporary fashion that speaks to your soul
            </p>
            <div className="space-x-4">
              <button
                onClick={() => scrollToSection('shop')}
                className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold py-4 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Shop Collection
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="border-2 border-white text-white hover:bg-white hover:text-black font-semibold py-4 px-8 rounded-full transition-all duration-300"
              >
                Explore More
              </button>
            </div>
          </div>
        </div>
        {/* Floating elements for elegance */}
        <div className="absolute bottom-10 left-10 animate-bounce">
          <div className="w-20 h-20 bg-white/10 rounded-full backdrop-blur-sm"></div>
        </div>
        <div className="absolute top-20 right-20 animate-pulse">
          <div className="w-16 h-16 bg-rose-500/20 rounded-full"></div>
        </div>
      </section>

      {/* Featured Categories Preview */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12 text-gray-800">Curated Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl shadow-xl transform group-hover:scale-105 transition-transform duration-300">
                <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Dresses" className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-300"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold">Evening Dresses</h3>
                  <p className="text-sm opacity-90">Timeless elegance</p>
                </div>
              </div>
            </div>
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl shadow-xl transform group-hover:scale-105 transition-transform duration-300">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Suits" className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-300"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold">Tailored Suits</h3>
                  <p className="text-sm opacity-90">Sophisticated style</p>
                </div>
              </div>
            </div>
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl shadow-xl transform group-hover:scale-105 transition-transform duration-300">
                <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Casual" className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-300"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold">Casual Chic</h3>
                  <p className="text-sm opacity-90">Effortless comfort</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;