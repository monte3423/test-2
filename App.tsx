
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#F5F1E8] min-h-screen selection:bg-[#6F4E37] selection:text-[#F5F1E8]">
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}

export default App;
