import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Reservation from './components/BookingAndOrderSection';
import Footer from './components/Footer';
import FullMenuModal from './components/FullMenuModal';

export default function App() {
  const [showFullMenu, setShowFullMenu] = useState(false);

  return (
    <div className="bg-neutral-950 min-h-screen text-white font-sans selection:bg-orange-500 selection:text-white">
      <Navbar setShowFullMenu={setShowFullMenu} />
      <main>
        <Hero />
        <Menu setShowFullMenu={setShowFullMenu} />
        <About />
        <Reservation />
      </main>
      <Footer />
      <FullMenuModal isOpen={showFullMenu} onClose={() => setShowFullMenu(false)} />
    </div>
  );
}