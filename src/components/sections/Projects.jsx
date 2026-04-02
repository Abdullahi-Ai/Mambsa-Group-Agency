import React, { useState } from 'react';
import Section from '../ui/Section';
import { MessageCircle, MapPin, Tag, ChevronLeft, ChevronRight, Image as ImageIcon, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'Konza View Gardens Phase 21',
    location: 'Konza',
    description: 'Prime plots now in Phase 21. Enjoy 0% interest flexible payment plans with absolutely no hidden charges.',
    price: 'KES 429k - 1.3M',
    tags: ['0% Interest', 'No Hidden Charges'],
    images: [
      '/images/konza-gate.png',
      '/images/konza-aerial.jpg'
    ]
  },
  {
    id: 2,
    title: 'Kajiado Prime Investments',
    location: 'Kajiado Town',
    description: 'Strategic 50x100 plots with panoramic views. Enjoy flexible payment plans featuring 0% interest on installments. Ideal for gated community development or immediate settlement.',
    price: 'KES 650k - 1.35M',
    tags: ['50x100 Plots', '0% Interest'],
    images: [
      '/images/kajiado-1.png',
      '/images/kajiado-2.png'
    ]
  },
  {
    id: 3,
    title: 'Msabaha Phase 2 & 3',
    location: 'Msabaha, Malindi',
    description: 'Prime 1/8 acre (50x100) and 1/4 acre (100x100) plots situated just 800m to 1.5km off the Mombasa-Malindi Highway. Perfect for immediate residential development.',
    price: 'KES 450k - 1.5M',
    tags: ['Highway Near', '1/8 & 1/4 Acre'],
    images: [
      '/images/malindi-phase2.mp4',
      '/images/placeholder.jpg'
    ]
  },
  {
    id: 4,
    title: 'Nanyuki Scenic Views',
    location: 'Nanyuki',
    description: 'Breathtaking 50x100 plots facing the majestic Mount Kenya. A perfect serene getaway for your retirement, private residence, or holiday home.',
    price: 'KES 600k - 1.45M',
    tags: ['Mount Kenya View', 'Ready Title Deeds'],
    images: ['/images/nanyuki-placeholder.jpg']
  }
];

const ProjectCard = ({ project, index }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = (e) => {
    e.preventDefault();
    setIsMuted(!isMuted);
  };

  const nextImage = (e) => {
    e.preventDefault(); // prevent triggering any parent clicks if wrapped
    setCurrentIdx((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = (e) => {
    e.preventDefault();
    setCurrentIdx((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-soft border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
    >

      <div className="relative h-64 overflow-hidden bg-gray-100 group/slider">
        <AnimatePresence initial={false} mode="wait">
          {project.images[currentIdx].endsWith('.mp4') ? (
            <div className="relative w-full h-full">
              <motion.video
                key={currentIdx}
                src={project.images[currentIdx]}
                autoPlay
                muted={isMuted}
                loop
                playsInline
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
              />
              <button
                onClick={toggleMute}
                className="absolute bottom-4 right-4 z-20 p-2 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-full text-white transition-all border border-white/20"
                aria-label={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
            </div>
          ) : (
            <motion.img
              key={currentIdx}
              src={project.images[currentIdx]}
              alt={`${project.title} - view ${currentIdx + 1}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
            />
          )}
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
        <div className="absolute top-4 right-3 sm:right-4 bg-white/90 backdrop-blur-sm text-brand-900 font-bold px-2 py-1 sm:px-4 sm:py-2 rounded-full shadow-md text-xs sm:text-sm z-10">
          {project.price}
        </div>

        {project.images.length > 1 && (
          <>
            <div className="absolute top-4 left-3 sm:left-4 bg-black/50 backdrop-blur-sm text-white text-[10px] sm:text-xs font-semibold px-2 py-1 sm:px-3 sm:py-1.5 rounded-full shadow-md z-10 flex items-center">
              <ImageIcon className="w-3 h-3 mr-1 sm:mr-1.5" />
              {currentIdx + 1}/{project.images.length} <span className="hidden sm:inline pl-1">Photos</span>
            </div>

            <button 
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white/80 hover:bg-white text-brand-900 rounded-full shadow-md z-10 opacity-100 md:opacity-0 group-hover/slider:opacity-100 transition-opacity"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white/80 hover:bg-white text-brand-900 rounded-full shadow-md z-10 opacity-100 md:opacity-0 group-hover/slider:opacity-100 transition-opacity"
              aria-label="Next Image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-1.5 z-10">
              {project.images.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === currentIdx ? 'w-4 bg-gold-400' : 'w-1.5 bg-white/60'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-5 sm:p-8">

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag, i) => (
            <span key={i} className="bg-brand-50 text-brand-700 text-xs font-semibold px-3 py-1 rounded-full border border-brand-100 flex items-center">
              <Tag className="w-3 h-3 mr-1" />
              {tag}
            </span>
          ))}
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-gold-600 transition-colors">
          {project.title}
        </h3>
        <div className="flex items-center text-gray-500 mb-4 font-medium">
          <MapPin className="w-4 h-4 mr-1 text-gold-500" />
          {project.location}
        </div>

        <p className="text-gray-600 mb-8 leading-relaxed line-clamp-3">
          {project.description}
        </p>

        <a 
          href={`https://wa.me/254728441738?text=Hello,%20I'm%20interested%20in%20the%20${encodeURIComponent(project.title)}`}
          className="w-full bg-brand-950 text-white font-semibold py-3 sm:py-4 rounded-xl flex items-center justify-center hover:bg-[#25D366] transition-colors duration-300 group/btn text-sm sm:text-base whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 group-hover/btn:scale-110 transition-transform flex-shrink-0" />
          <span className="truncate">Inquire on WhatsApp</span>
        </a>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <Section id="projects" bg="bg-stone-50 text-center">

      <div className="max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-brand-950 mb-4">
          Available Prime Plots
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          Explore our handpicked verified properties. Each plot comes with a ready title deed and flexible payment plans tailored to help you own your land.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8 text-left">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </Section>
  );
};

export default Projects;
