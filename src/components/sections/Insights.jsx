import React from 'react';
import Section from '../ui/Section';
import { motion } from 'framer-motion';
import { TrendingUp, Home, Zap, HeartHandshake, ArrowRight } from 'lucide-react';

const articles = [
  {
    title: "The Mabsa Advantage: More Than Just a Sale",
    tag: "Our Philosophy",
    icon: HeartHandshake,
    content: "At Mabsa Group, our relationship with you doesn't end when you receive your title deed. We are committed to your entire home-ownership journey. We provide 0% interest on all flexible payment plans, and once you are ready to build, our team provides expert support in construction and architectural design to ensure your vision becomes a reality.",
    color: "bg-emerald-50 text-emerald-700 border-emerald-100"
  },
  {
    title: "Why Konza View Garden is the Gold Standard",
    tag: "Investment Spotlight",
    icon: TrendingUp,
    content: "Situated at the heart of Kenya's 'Silicon Savannah,' Konza View Garden offers unparalleled commercial potential. Located just off the main highway with excellent connectivity, it's a strategic hub for investors looking for high-growth logistics and business operations near the upcoming Konza Technopolis.",
    color: "bg-amber-50 text-amber-700 border-amber-100"
  }
];

const Insights = () => {
  return (
    <Section id="insights" bg="bg-white">
      <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-16">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 tracking-tight">
          Expert <span className="text-gold-600">Investment Insights</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-600 leading-relaxed font-medium">
          Make informed decisions with our deep dives into the Kenyan real estate market and the unique Mabsa Group approach.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12 max-w-7xl mx-auto">
        {articles.map((article, index) => {
          const Icon = article.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="flex flex-col bg-stone-50 rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="p-6 sm:p-10 flex flex-col h-full">
                <div className="flex items-center justify-between mb-5 sm:mb-8">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border ${article.color}`}>
                    {article.tag}
                  </span>
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-500">
                    <Icon className="w-6 h-6 text-brand-950" />
                  </div>
                </div>

                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-brand-950 mb-4 sm:mb-6 leading-tight group-hover:text-gold-600 transition-colors">
                  {article.title}
                </h3>

                <p className="text-gray-600 text-lg leading-relaxed mb-8 flex-grow">
                  {article.content}
                </p>

                <div className="pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200">
                        <img 
                          src={`https://i.pravatar.cc/150?u=${i + index}`} 
                          alt="reader" 
                          className="w-full h-full rounded-full grayscale"
                        />
                      </div>
                    ))}
                    <span className="pl-2 sm:pl-4 text-xs sm:text-sm font-semibold text-gray-400 self-center whitespace-nowrap">
                      +1.2k readers
                    </span>
                  </div>

                  <a 
                    href="#contact" 
                    className="flex items-center text-sm sm:text-base font-bold text-brand-950 hover:text-gold-600 transition-colors group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform duration-300 whitespace-nowrap ml-2"
                  >
                    Consult an Expert
                    <ArrowRight className="ml-1 sm:ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px" }}
        className="mt-12 sm:mt-20 max-w-5xl mx-auto bg-brand-950 rounded-3xl p-6 sm:p-10 md:p-12 text-white relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 items-center">
          <div className="text-center sm:text-left">
            <p className="text-gold-400 font-bold uppercase tracking-widest text-xs mb-1">Interest Free</p>
            <h4 className="text-xl sm:text-2xl font-bold">0% Interest Rates</h4>
            <p className="text-gray-400 text-sm mt-1">Ethical investment with no hidden charges or interest fees.</p>
          </div>
          <div className="text-center sm:text-left">
            <p className="text-gold-400 font-bold uppercase tracking-widest text-xs mb-1">Lifetime Partnership</p>
            <h4 className="text-xl sm:text-2xl font-bold">Post-Purchase Support</h4>
            <p className="text-gray-400 text-sm mt-1">We help with construction, walling, and building approvals.</p>
          </div>
          <div className="flex justify-center sm:justify-end">
            <a 
              href="https://wa.me/254728441738?text=I'd%20like%20to%20learn%20more%20about%20your%200%25%20interest%20plans"
              className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-brand-950 font-bold rounded-2xl hover:bg-gold-500 transition-all shadow-xl text-sm sm:text-base w-full sm:w-auto text-center"
            >
              Get Started Now
            </a>
          </div>
        </div>
      </motion.div>
    </Section>
  );
};

export default Insights;
