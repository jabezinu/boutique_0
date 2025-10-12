import React from 'react';
import Nav from './components/Nav';
import Home from './components/Home';
import Shop from './components/Shop';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Blog from './components/Blog';
import Footer from './components/Footer';

export default function App() {
  return (
    <div>
      <Nav />
      <Home />
      <Shop />
      <About />
      <Testimonials />
      <Contact />
      <Blog />
      <Footer />
    </div>
  );
}