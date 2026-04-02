import React, { useEffect } from 'react';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingWhatsApp from './components/ui/FloatingWhatsApp';

import Hero from './components/sections/Hero';
import Stats from './components/sections/Stats';
import OfficeServices from './components/sections/OfficeServices';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Insights from './components/sections/Insights';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Testimonials from './components/sections/Testimonials';
import Process from './components/sections/Process';
import Gallery from './components/sections/Gallery';
import CEO from './components/sections/CEO';
import CTABanner from './components/sections/CTABanner';
import Contact from './components/sections/Contact';

function App() {
  useEffect(() => {

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    window.scrollTo(0, 0);

    if (window.location.hash) {
      window.history.replaceState(null, document.title, window.location.pathname + window.location.search);
    }
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-brand-900 selection:text-white pb-0 w-full overflow-x-hidden relative">
      <Navbar />

      <main>
        <Hero />
        <Stats />
        <OfficeServices />
        <About />
        <Projects />
        <Insights />
        <WhyChooseUs />
        <Testimonials />
        <Process />
        <Gallery />
        <CEO />
        <CTABanner />
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
