import React from 'react';
import Section from '../ui/Section';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { Phone, MessageCircle, ArrowRight } from 'lucide-react';

const CTABanner = () => {
  return (
    <Section id="cta" bg="bg-brand-950 text-white" className="relative overflow-hidden">

      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto text-center py-10 md:py-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-4xl md:text-5xl font-bold mb-5 tracking-tight"
        >
          Ready to Secure Your Plot Today?
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm sm:text-xl text-gray-300 font-medium mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Do not miss out on prime real estate opportunities. Reach out to our agents to start your journey towards land ownership.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full"
        >
          <Button href="https://wa.me/254728441738?text=Hello,%20I'd%20like%20to%20book%20a%20site%20visit" variant="secondary" size="lg" className="w-full sm:w-auto min-w-[200px]" icon={ArrowRight}>
            Book Site Visit
          </Button>
          <Button href="https://wa.me/254728441738?text=Hello,%20I'd%20like%20to%20speak%20with%20an%20agent." variant="whatsapp" size="lg" className="w-full sm:w-auto min-w-[200px]" icon={MessageCircle}>
            Chat on WhatsApp
          </Button>
          <Button href="tel:+254728441738" variant="outline" size="lg" className="border-gold-500 text-gold-500 hover:bg-gold-500/10 w-full sm:w-auto min-w-[200px]" icon={Phone}>
            Call Now
          </Button>
        </motion.div>
      </div>
    </Section>
  );
};

export default CTABanner;
