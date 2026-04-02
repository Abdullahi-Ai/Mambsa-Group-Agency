import React from 'react';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';

const Footer = () => {
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const projects = [
    { name: 'Konza View Gardens', href: '#projects' },
    { name: 'Kajiado Prime Investments', href: '#projects' },
    { name: 'Msabaha Phase 2 & 3', href: '#projects' },
    { name: 'Nanyuki Scenic Views', href: '#projects' },
  ];

  return (
    <footer className="bg-brand-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          <div className="sm:col-span-2 lg:col-span-1">
            <div className="bg-white/5 p-2 rounded-xl border border-white/10 mb-5 w-fit shadow-inner">
              <img 
                src="/images/logo.png" 
                alt="Mabsa Group Logo" 
                className="h-10 w-auto brightness-125"
              />
            </div>
            <p className="text-gray-400 leading-relaxed mb-5 text-sm">
              Your trusted partner in securing prime, affordable land with ready title deeds across Kenya. Invest with confidence today.
            </p>
            <a 
              href="https://www.facebook.com/MABSAGROUPAgencyLTD" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 text-sm font-semibold hover:text-gold-500 transition-colors bg-white/5 px-4 py-2 rounded-lg border border-white/10 hover:bg-white/10"
            >
              <ExternalLink className="w-4 h-4" />
              Follow us on Facebook
            </a>
          </div>

          <div>
            <h4 className="text-base font-semibold mb-5 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold mb-5 text-white">Prime Locations</h4>
            <ul className="space-y-3">
              {projects.map(p => (
                <li key={p.name}>
                  <a href={p.href} className="text-gray-400 hover:text-gold-500 transition-colors text-sm">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold mb-5 text-white">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm leading-relaxed">
                  Yare Plaza, Eastleigh<br/>Nairobi, Kenya
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+254728441738" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">+254 728 441 738</a>
                  <a href="tel:+254742445146" className="text-gray-400 hover:text-gold-500 transition-colors text-sm">+254 742 445 146</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-500 flex-shrink-0" />
                <a href="mailto:info@mabsagroup.com" className="text-gray-400 hover:text-gold-500 transition-colors text-sm break-all">
                  info@mabsagroup.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 text-center sm:text-left">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} Mabsa Group Agency Ltd. All Rights Reserved.
          </p>
          <div className="flex justify-center sm:justify-end gap-6 text-xs">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
