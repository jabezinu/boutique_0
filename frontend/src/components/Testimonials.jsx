import React, { useState, useEffect } from 'react';
import { testimonials } from '../utils/data';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const galleryImages = [
    '/src/assets/images/style1.jpg',
    '/src/assets/images/style2.jpg',
    '/src/assets/images/style3.jpg',
    '/src/assets/images/style4.jpg',
    '/src/assets/images/style5.jpg',
    '/src/assets/images/style6.jpg',
    '/src/assets/images/style7.jpg',
    '/src/assets/images/style8.jpg'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000); // Change testimonial every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="testimonials" className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 text-gray-800">What Our Customers Say</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real stories from real customers who found their perfect style with LUXE
          </p>
        </div>

        {/* Testimonials */}
        <div className="relative mb-20">
          <div className="max-w-4xl mx-auto">
            <div className="relative bg-gradient-to-br from-white via-gray-50 to-rose-50 p-12 rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
              {/* Background decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full opacity-20 -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-purple-100 to-rose-100 rounded-full opacity-30 translate-y-12 -translate-x-12"></div>

              <div className="relative z-10">
                {/* Decorative quote mark */}
                <div className="absolute -top-4 -left-4 text-8xl text-rose-200 font-serif leading-none opacity-50">"</div>

                <div className="text-center mb-8">
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-6 h-6 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>

                <div className="text-center">
                  <blockquote className="text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                    {testimonials[currentIndex].review}
                  </blockquote>

                  <div className="text-center">
                    <h3 className="font-bold text-gray-800 text-xl mb-2">{testimonials[currentIndex].name}</h3>
                    <p className="text-gray-500">Verified Customer</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation dots */}
            <div className="flex justify-center mt-8">
              <div className="flex space-x-3">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-gradient-to-r from-rose-400 to-pink-500 scale-125'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Section */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Style Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div key={index} className="group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={image}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-64 object-contain"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Testimonials;