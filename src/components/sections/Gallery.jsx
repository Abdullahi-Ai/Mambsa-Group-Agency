import React from 'react';
import Section from '../ui/Section';
import { motion } from 'framer-motion';

const galleryItems = [
  {
    id: 1,
    title: 'On-Site Development',
    category: 'Site Progress',
    image: '/images/site-visit-1.jpg',
  },
  {
    id: 2,
    title: 'Sunday Group Visit',
    category: 'Free Site Visit',
    image: '/images/konza-aerial.jpg',
  },
  {
    id: 3,
    title: 'Verified Land Inspection',
    category: 'Site Visit',
    image: '/images/placeholder.jpg',
  },
  {
    id: 4,
    title: 'Customer Experience',
    category: 'Our Clients',
    image: '/images/aerial-plot.jpg',
  }
];

const Gallery = () => {
  return (
    <Section id="gallery" bg="bg-white">
      <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-16">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
          See the Progress Yourself
        </h2>
        <p className="text-sm sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto mb-6 sm:mb-8">
          We organize <span className="text-brand-700 font-bold underline decoration-gold-500">Free Site Visits Every Sunday</span> for our clients. Experience the land firsthand before making your investment.
        </p>

        <div className="flex justify-center">
          <a 
            href="https://wa.me/254728441738?text=Hello,%20I'd%20like%20to%20book%20a%20Free%20Sunday%20Site%20Visit!"
            className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-gold-500 hover:bg-gold-600 text-brand-950 font-bold rounded-2xl shadow-xl hover:-translate-y-1 transition-all group text-sm sm:text-base"
          >
            <span>Book Your Free Visit Now</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-brand-950 text-white rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform text-base">
              →
            </div>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {galleryItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="relative rounded-2xl overflow-hidden group shadow-soft h-52 sm:h-64"
          >
            <img 
              src={item.image} 
              alt={item.title} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            <div className="absolute bottom-4 left-4 right-4 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <span className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg text-brand-950 font-bold text-sm shadow-md">
                {item.title}
              </span>
            </div>

            <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full">
              {item.category}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Gallery;
