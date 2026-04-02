import React from 'react';
import Section from '../ui/Section';
import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Choose Your Location',
    description: 'Browse our portfolio of verified properties and select a location that aligns with your investment goals or settlement plans.'
  },
  {
    num: '02',
    title: 'Talk to Our Agent',
    description: 'Reach out to our dedicated team via WhatsApp or phone. We will provide all the necessary details, pricing, and answer your questions.'
  },
  {
    num: '03',
    title: 'Book a Site Visit',
    description: 'We offer guided site visits so you can physically inspect the land and verify the beacons before making any commitment.'
  },
  {
    num: '04',
    title: 'Secure Your Plot',
    description: 'Make your deposit, sign the paperwork, and we will initiate the title deed transfer process immediately.'
  }
];

const Process = () => {
  return (
    <Section id="process" bg="bg-brand-950 text-white">

      <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-16">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 tracking-tight">
          How to Buy a Plot in 4 Simple Steps
        </h2>
        <p className="text-sm sm:text-lg text-gray-300 leading-relaxed font-medium">
          We have streamlined the land acquisition process to ensure it is secure, transparent, and completely stress-free.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">

        <div className="hidden lg:block absolute top-[4.5rem] left-[10%] right-[10%] h-0.5 bg-brand-800 z-0 border-t border-dashed border-gold-500/30"></div>

        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative z-10 flex flex-col items-center text-center group"
          >

            <div className="w-20 h-20 rounded-full bg-brand-900 border-2 border-gold-500 flex items-center justify-center text-2xl font-bold text-gold-400 mb-6 group-hover:bg-gold-500 group-hover:text-brand-950 transition-colors duration-300 shadow-xl shadow-black/20">
              {step.num}
            </div>

            <h3 className="text-xl font-bold mb-4 group-hover:text-gold-400 transition-colors">
              {step.title}
            </h3>

            <p className="text-gray-400 leading-relaxed px-4">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Process;
