import React from 'react';
import Section from '../ui/Section';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <Section id="contact" bg="bg-stone-50">
      <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-16">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
          Get in Touch
        </h2>
        <p className="text-sm sm:text-lg text-gray-600 leading-relaxed font-medium">
          Have questions about our plots? Ready to book a site visit? Our team is available to assist you immediately.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

        <div className="space-y-6">
          <motion.a 
            href="https://wa.me/254728441738?text=Hello,%20I%20have%20an%20inquiry%20about%20Mabsa%20Group%20Properties."
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center p-4 sm:p-6 bg-white rounded-2xl shadow-soft border border-gray-100 hover:border-[#25D366] hover:shadow-xl transition-all group"
          >
            <div className="w-14 h-14 bg-[#25D366]/10 text-[#25D366] rounded-xl flex items-center justify-center mr-6 group-hover:bg-[#25D366] group-hover:text-white transition-colors">
              <MessageCircle className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-gray-900 mb-1">WhatsApp Us</h4>
              <p className="text-gray-500 font-medium">Fastest way to get answers</p>
            </div>
          </motion.a>

          <motion.a 
            href="tel:+254728441738"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center p-4 sm:p-6 bg-white rounded-2xl shadow-soft border border-gray-100 hover:border-gold-500 hover:shadow-xl transition-all group"
          >
            <div className="w-14 h-14 bg-gold-50 text-gold-600 rounded-xl flex items-center justify-center mr-6 group-hover:bg-gold-500 group-hover:text-brand-950 transition-colors">
              <Phone className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-gray-900 mb-1">Call Now</h4>
              <p className="text-gray-500 font-medium">+254 728 441 738</p>
              <p className="text-gray-400 text-sm font-medium">+254 742 445 146</p>
            </div>
          </motion.a>

          <motion.a 
            href="mailto:info@mabsagroup.com"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center p-4 sm:p-6 bg-white rounded-2xl shadow-soft border border-gray-100 hover:border-brand-500 hover:shadow-xl transition-all group"
          >
            <div className="w-14 h-14 bg-brand-50 text-brand-600 rounded-xl flex items-center justify-center mr-6 group-hover:bg-brand-950 group-hover:text-white transition-colors">
              <Mail className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-gray-900 mb-1">Email Us</h4>
              <p className="text-gray-500 font-medium">info@mabsagroup.com</p>
            </div>
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white p-6 rounded-3xl shadow-soft border border-gray-100 h-full flex flex-col"
        >
          <div className="flex items-center mb-6">
            <MapPin className="w-6 h-6 text-brand-600 mr-3" />
            <h3 className="text-2xl font-bold text-gray-900">Our Office</h3>
          </div>
          <div className="text-gray-600 leading-relaxed mb-6 font-medium">
            Yare Plaza, Eastleigh<br />
            Nairobi, Kenya<br />
            <span className="block mt-4 text-xs uppercase tracking-widest text-gold-600 mb-2">Operating Hours</span>
            <div className="space-y-1 text-sm">
              <p>Mon - Thu: 8:00 AM - 6:00 PM</p>
              <p>Fri: 8:00 AM - 11:30 AM & 2:00 PM - 8:00 PM</p>
              <p>Sat - Sun: 8:00 AM - 6:00 PM</p>
            </div>
          </div>

          <div className="flex-1 w-full bg-gray-100 rounded-2xl overflow-hidden relative min-h-[300px] border border-gray-200 group shadow-inner">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.825123456789!2d36.8494742!3d-1.2775465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f17a81eeb574f%3A0x66dbd7c5cf14624a!2sMabsa%20Group%20Agency%20Ltd!5e0!3m2!1sen!2ske!4v1711980000000!5m2!1sen!2ske" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Mabsa Group Office Location"
              className="grayscale-[0.2] contrast-[1.1] hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>
        </motion.div>

      </div>
    </Section>
  );
};

export default Contact;
