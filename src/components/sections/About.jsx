import React from 'react';
import Section from '../ui/Section';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const About = () => {
  const points = [
    "Strictly Verified Title Deeds",
    "Transparent Legal Process",
    "Strategic & High-Growth Locations",
    "Flexible Payment Plans"
  ];

  return (
    <Section id="about" bg="bg-white" className="overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="space-y-4 sm:translate-y-6">
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Mabsa Real Estate" 
                className="rounded-2xl w-full h-48 sm:h-64 object-cover shadow-soft"
              />
              <img 
                src="/images/aerial-plot.jpg" 
                alt="Mabsa Aerial Plot" 
                className="rounded-2xl w-full h-48 sm:h-64 object-cover shadow-soft"
              />
            </div>
            <div className="space-y-4">
              <img 
                src="/images/fijass-gate.png" 
                alt="Fijass Garden Gate" 
                className="rounded-2xl w-full h-48 sm:h-64 object-cover shadow-soft"
              />
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Property Development" 
                className="rounded-2xl w-full h-48 sm:h-64 object-cover shadow-soft"
              />
            </div>
          </div>

          <div className="absolute -bottom-2 sm:-bottom-6 left-0 sm:-left-6 bg-brand-950 p-4 sm:p-6 rounded-2xl shadow-xl flex items-center space-x-4 z-10 w-fit">
            <div className="text-gold-400 font-bold text-4xl">10+</div>
            <div className="text-white text-sm font-medium leading-tight">
              Years of <br/>Trusted <br/>Service
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="uppercase text-gold-600 font-bold tracking-wider text-sm mb-4 flex items-center">
            <span className="w-8 h-0.5 bg-gold-500 mr-3"></span>
            About Mabsa Group
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Helping you invest in land with absolute confidence
          </h2>

          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Mabsa Group Agency Ltd is a premier real estate company dedicated to making property ownership simple, transparent, and secure. We specialize in finding prime, high-growth plots across Kenya and ensuring every piece of land comes with a ready title deed.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {points.map((point, index) => (
              <li key={index} className="flex items-center text-gray-800 font-medium">
                <CheckCircle2 className="w-6 h-6 text-brand-500 mr-3 flex-shrink-0" />
                {point}
              </li>
            ))}
          </ul>

          <Button href="#projects" variant="primary" icon={ArrowRight}>
            Discover Our Projects
          </Button>
        </motion.div>

      </div>
    </Section>
  );
};

export default About;
