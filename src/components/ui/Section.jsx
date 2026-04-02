import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Section = ({ 
  children, 
  id, 
  className = "", 
  containerClass = "",
  bg = "bg-white",
  delay = 0 
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });

  return (
    <section id={id} className={`py-16 md:py-24 lg:py-32 ${bg} ${className}`}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.55, delay: delay, ease: "easeOut" }}
        className={`max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 ${containerClass}`}
      >
        {children}
      </motion.div>
    </section>
  );
};

export default Section;
