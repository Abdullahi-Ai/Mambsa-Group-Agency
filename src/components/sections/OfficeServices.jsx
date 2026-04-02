import React from 'react';
import Section from '../ui/Section';
import { motion } from 'framer-motion';
import { Calendar, Landmark, Ruler, ArrowRight } from 'lucide-react';

const officeServices = [
  {
    icon: Calendar,
    title: 'Booking Site Visits',
    description: 'Schedule your free site visits to our flagship property projects, including Konza Technopolis, directly from our Nairobi office.'
  },
  {
    icon: Landmark,
    title: 'Property Investment',
    description: 'Expert consultations for purchasing prime plots. We ensure every plot comes with ready, individual Title Deeds for your security.'
  },
  {
    icon: Ruler,
    title: 'Construction & Design',
    description: 'Beyond land, we offer comprehensive discussions for general construction and professional architectural services for your future home.'
  }
];

const OfficeServices = () => {
  return (
    <Section id="services" bg="bg-stone-50">
      <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-16">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 tracking-tight">
          Key Services at our <span className="text-gold-600">Nairobi Office</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-600 leading-relaxed font-medium">
          Our Yare Plaza office is more than just a workspace—it's your gateway to secure land ownership and professional construction services.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-8 max-w-7xl mx-auto">
        {officeServices.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 sm:p-8 rounded-3xl shadow-soft border border-gray-100 hover:border-gold-400 hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              <div className="w-16 h-16 bg-gold-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-white transition-colors duration-300">
                <Icon className="w-8 h-8 text-gold-600 group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-8 flex-grow">
                {service.description}
              </p>
              <a 
                href="#contact" 
                className="flex items-center text-sm font-bold text-brand-950 uppercase tracking-widest group/link hover:text-gold-600 transition-colors"
              >
                Inquire Now
                <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
};

export default OfficeServices;
