import React, { useState } from 'react';
import { products } from '../utils/data';

const Shop = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = filter === 'All' ? products : products.filter(p => p.category === filter);

  const openModal = (product) => {
    setSelectedProduct(product);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  const categories = ['All', 'Dresses', 'Suits', 'Casual'];

  return (
    <div id="shop" className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 text-gray-800">Curated Collections</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover pieces that blend timeless elegance with contemporary style
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-full shadow-lg p-2 flex space-x-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  filter === category
                    ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="group cursor-pointer">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform group-hover:scale-105 transition-all duration-300 hover:shadow-2xl">
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
                  <div className="absolute top-4 right-4">
                    <button className="bg-white/90 hover:bg-white p-2 rounded-full shadow-md transform hover:scale-110 transition-all duration-200">
                      <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h2 className="text-xl font-bold text-gray-800 group-hover:text-rose-600 transition-colors duration-300">
                      {product.name}
                    </h2>
                    <span className="text-2xl font-bold text-rose-500">{product.price}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{product.category}</p>
                  <div className="flex space-x-3">
                    <button className="flex-1 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold py-3 px-4 rounded-full shadow-md transform hover:scale-105 transition-all duration-300">
                      Add to Cart
                    </button>
                    <button className="bg-gray-100 hover:bg-gray-200 p-3 rounded-full transition-colors duration-200" onClick={() => openModal(product)}>
                      <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-3xl p-8 max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Can't Find What You're Looking For?</h3>
            <p className="text-gray-600 mb-6">Contact our style experts for personalized recommendations</p>
            <a
              href="tel:+251901091745"
              className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 inline-block"
            >
              Get Style Advice
            </a>
          </div>
        </div>
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 p-2 rounded-full transition-colors duration-200 z-10"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                {/* Product Image */}
                <div className="p-6">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-80 object-cover rounded-xl"
                  />
                </div>

                {/* Product Details */}
                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <div className="mb-4">
                      <span className="bg-rose-100 text-rose-600 px-3 py-1 rounded-full text-sm font-medium">
                        {selectedProduct.category}
                      </span>
                    </div>

                    <h2 className="text-3xl font-bold text-gray-800 mb-4">{selectedProduct.name}</h2>

                    <div className="text-4xl font-bold text-rose-500 mb-6">{selectedProduct.price}</div>

                    <div className="space-y-4 mb-6">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Description</h3>
                        <p className="text-gray-600 leading-relaxed">
                          This exquisite {selectedProduct.name.toLowerCase()} combines timeless elegance with contemporary style.
                          Crafted with premium materials and attention to detail, it's perfect for any occasion.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Features</h3>
                        <ul className="text-gray-600 space-y-1">
                          <li>• Premium quality materials</li>
                          <li>• Expert craftsmanship</li>
                          <li>• Versatile styling options</li>
                          <li>• Comfortable fit</li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">Care Instructions</h3>
                        <p className="text-gray-600 text-sm">
                          Dry clean only. Store in a cool, dry place away from direct sunlight.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <button className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold py-4 px-6 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300">
                      Add to Cart - {selectedProduct.price}
                    </button>
                    <button className="w-full border-2 border-rose-500 text-rose-500 hover:bg-rose-500 hover:text-white font-semibold py-3 px-6 rounded-full transition-all duration-300">
                      Add to Wishlist
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Shop;