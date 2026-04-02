import React from 'react';
import Section from '../ui/Section';
import { Home, Users, MapPin, Map } from 'lucide-react';
import { motion } from 'framer-motion';

const Stats = () => {
  const stats = [
    { id: 1, name: 'Happy Clients', value: '2,500+', icon: Users },
    { id: 2, name: 'Title Deeds Issued', value: '1,800+', icon: Map },
    { id: 3, name: 'Prime Locations', value: '15+', icon: MapPin },
    { id: 4, name: 'Site Visits Run', value: '5,000+', icon: Home },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <Section id="stats" className="bg-stone-50 md:-mt-20 py-10 z-20 relative">
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div 
              key={stat.id}
              variants={item}
              className="bg-white rounded-2xl p-5 sm:p-6 lg:p-8 shadow-soft border border-gray-100 flex flex-col items-center justify-center text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-brand-50 rounded-full flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-brand-950 transition-colors">
                <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-brand-600 group-hover:text-gold-400 transition-colors" />
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-brand-950 mb-1">{stat.value}</h3>
              <p className="text-gray-600 font-medium text-xs sm:text-sm">{stat.name}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
};

export default Stats;
