import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { ShieldCheck, MapPin, CalendarClock, MessageCircle, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen w-full flex items-center justify-center pt-20 md:pt-0">

      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-brand-950/85 via-brand-950/65 to-brand-950/90 z-10" />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-5 sm:px-8 lg:px-8 flex flex-col items-center justify-center text-center w-full py-16 md:py-0">

        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-wrap justify-center gap-2 mb-8 w-full"
        >
          {[
            { icon: ShieldCheck, label: 'Verified Plots' },
            { icon: CalendarClock, label: 'Flexible Payments' },
            { icon: MapPin, label: 'Prime Locations' },
            { icon: ShieldCheck, label: '0% Interest' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="glass-dark py-1.5 px-3 rounded-full flex items-center text-white/90 text-xs font-semibold whitespace-nowrap">
              <Icon className="w-3.5 h-3.5 text-gold-400 mr-1.5 flex-shrink-0" />
              {label}
            </div>
          ))}
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-tight max-w-4xl mb-5"
        >
          Own Affordable Plots with{' '}
          <span className="text-gold-400 relative inline-block">
            Ready Title Deeds
            <span className="absolute -bottom-1 left-0 w-full h-0.5 md:h-1.5 bg-gold-500/40 rounded-full"></span>
          </span>
          {' '}in Prime Locations
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-sm sm:text-base md:text-xl text-gray-200 max-w-2xl mb-10 leading-relaxed px-2"
        >
          Invest with confidence. Mabsa Group provides strictly vetted land with immediate title deed transfers, flexible installment plans, and strategic access to upcoming amenities across Kenya.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-center w-full max-w-lg sm:max-w-none"
        >
          <Button href="https://wa.me/254728441738?text=Hello,%20I'd%20like%20to%20book%20a%20site%20visit" variant="secondary" size="lg" className="w-full sm:w-auto" icon={ArrowRight}>
            Book Site Visit
          </Button>
          <Button href="#projects" variant="primary" size="lg" className="w-full sm:w-auto">
            View Available Plots
          </Button>
          <Button href="https://wa.me/254728441738?text=Hello,%20I'd%20like%20to%20speak%20with%20an%20agent." variant="whatsapp" size="lg" className="w-full sm:w-auto" icon={MessageCircle}>
            Chat on WhatsApp
          </Button>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-stone-50 to-transparent z-10"></div>
    </section>
  );
};

export default Hero;
