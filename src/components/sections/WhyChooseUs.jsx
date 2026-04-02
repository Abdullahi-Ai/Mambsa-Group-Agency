import React from 'react';
import Section from '../ui/Section';
import { motion } from 'framer-motion';
import { CreditCard, Crosshair, BookOpen, Search, ShieldCheck, HeartHandshake } from 'lucide-react';

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Ready Title Deeds',
    description: 'Every property we list comes with a ready title deed for immediate transfer — no waiting, no guessing.'
  },
  {
    icon: CreditCard,
    title: 'Flexible Payment Plans',
    description: 'Tailored installment plans structured over 6–12 months. Pay at your own comfortable pace with 0% interest.'
  },
  {
    icon: Crosshair,
    title: 'Prime Locations',
    description: 'We carefully select plots based on growth potential, infrastructure, and accessibility to essential amenities.'
  },
  {
    icon: HeartHandshake,
    title: 'Trusted Real Estate Partner',
    description: 'Thousands of happy clients and proven land handovers. Our reputation in Kenya speaks for itself.'
  },
  {
    icon: Search,
    title: 'Transparent Process',
    description: 'No hidden fees. Complete transparency from the moment you inquire to the day you receive your title document.'
  },
  {
    icon: BookOpen,
    title: 'Guided Site Visits',
    description: 'Free organized site visits every Sunday so you can physically verify your plot before any commitment.'
  }
];

const WhyChooseUs = () => {
  return (
    <Section id="why-us" bg="bg-white relative overflow-hidden">

      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-72 h-72 bg-brand-50 rounded-full blur-3xl opacity-40 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-72 h-72 bg-gold-50 rounded-full blur-3xl opacity-40 pointer-events-none"></div>

      <div className="max-w-3xl mx-auto mb-12 text-center relative z-10">
        <div className="uppercase text-gold-600 font-bold tracking-widest text-xs mb-4 inline-block px-4 py-1 bg-gold-50 rounded-full">
          Our Competitive Advantage
        </div>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-5 tracking-tight leading-tight">
          Why Choosing <span className="text-brand-950 italic">With Us?</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
          We strip away the complexities of land investment, replacing them with trust, transparency, and a seamless process tailored for your future.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 relative z-10">
        {reasons.map((reason, index) => {
          const Icon = reason.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-premium hover:-translate-y-1 transition-all duration-400"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-brand-50 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-brand-950 group-hover:rotate-6 transition-all duration-400 shadow-inner">
                <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-brand-900 group-hover:text-gold-400 transition-colors duration-400" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-950 transition-colors">
                {reason.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                {reason.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
};

export default WhyChooseUs;
