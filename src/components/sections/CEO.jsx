import React from 'react';
import Section from '../ui/Section';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { Quote, UserCheck } from 'lucide-react';

const CEO = () => {
  return (
    <Section id="leadership" bg="bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-stone-50 rounded-3xl p-6 sm:p-8 md:p-12 shadow-soft border border-gray-100">

          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 relative flex justify-center"
          >
            <div className="w-48 h-48 sm:w-64 sm:h-64 lg:w-full lg:h-80 relative">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gold-500/10 rounded-[32px] blur-2xl group-hover:bg-gold-500/20 transition-all duration-500"></div>
                <img 
                  src="/images/ceo.png" 
                  alt="Dr. Abdiaziz Mohamud" 
                  className="relative rounded-3xl w-full aspect-[4/5] object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute -bottom-5 -right-4 sm:-bottom-6 sm:-right-6 bg-white p-4 sm:p-5 rounded-2xl shadow-xl border border-gold-100">
                  <p className="text-brand-950 font-bold text-base mb-0.5">Dr. Abdiaziz Mohamud</p>
                  <p className="text-gold-600 font-semibold text-xs uppercase tracking-wider">CEO & Founder</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8 lg:pl-10 mt-8 sm:mt-10 lg:mt-0"
          >

            <Quote className="w-10 h-10 text-brand-100 mb-2" />

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5 tracking-tight">
                A Message from Leadership
              </h2>

              <p className="text-base sm:text-xl text-gray-600 leading-relaxed font-medium italic mb-8">
                "Our mission at Mabsa Group is simple: to make genuine land ownership accessible, transparent, and absolutely secure for everyone. We believe investing in land is the foundation to generational wealth, and we ensure every piece of land we offer comes with a ready title deed and peace of mind."
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-gray-200 pt-6">
                <div>
                  <h4 className="text-base font-bold text-brand-950 mb-1">Mabsa Leadership Team</h4>
                  <p className="text-sm text-gray-500 font-medium">Guiding your investment journey</p>
                </div>

                <Button href="#contact" variant="outline" size="md" icon={UserCheck}>
                  Talk to Our Team
                </Button>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default CEO;
