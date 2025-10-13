import React from 'react';

const About = () => {
  const stats = [
    { number: '500+', label: 'Happy Customers' },
    { number: '1000+', label: 'Unique Pieces' },
    { number: '50+', label: 'Designers' },
    { number: '4.9', label: 'Average Rating' }
  ];

  const values = [
    {
      icon: '✨',
      title: 'Quality Craftsmanship',
      description: 'Every piece is meticulously crafted with attention to detail and premium materials.'
    },
    {
      icon: '🎨',
      title: 'Unique Designs',
      description: 'We curate exclusive collections that you won\'t find anywhere else.'
    },
    {
      icon: '🌱',
      title: 'Sustainable Practices',
      description: 'Committed to eco-friendly materials and ethical manufacturing processes.'
    },
    {
      icon: '💝',
      title: 'Customer Satisfaction',
      description: 'Your happiness and confidence in our products is our ultimate goal.'
    }
  ];

  return (
    <div id="about" className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 text-gray-800">Our Story</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Founded in 2020, LUXE has been dedicated to bringing exceptional fashion pieces to discerning customers.
            We believe that fashion should be an expression of individuality, crafted with quality, and sustainable for our planet.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-rose-500 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-gray-800">Crafting Timeless Elegance</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our journey began with a simple vision: to create fashion that not only looks beautiful but feels meaningful.
              We work closely with talented designers and artisans to bring you collections that tell a story and stand the test of time.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Every season, we carefully select pieces that blend contemporary trends with classic silhouettes,
              ensuring our customers always have access to wardrobe essentials that elevate their personal style.
            </p>
            <button className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300">
              Discover Our Vision
            </button>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              alt="Elegant boutique interior"
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
              <div className="text-3xl font-bold text-rose-500">2020</div>
              <div className="text-gray-600">Founded with passion</div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-rose-50 to-pink-50 rounded-3xl p-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">Ready to Experience LUXE?</h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us for their fashion needs.
            Discover your perfect style today.
          </p>
          <button
            onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold py-4 px-10 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Start Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;