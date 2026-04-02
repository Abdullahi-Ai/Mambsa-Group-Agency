import React from 'react';
import Section from '../ui/Section';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Alhaji Omar K.",
    role: "Business Owner",
    content: "Alhamdulillah, I finally secured my plot in Kajiado. The process was transparent and the 0% interest payment plan was very accommodating for my family's needs. A truly honest partner in land investment.",
    avatar: "https://i.pravatar.cc/150?u=omar"
  },
  {
    name: "Sister Fatuma Z.",
    role: "Education Professional",
    content: "MashaAllah, the Mabsa team is exceptional. They handled all the title deed paperwork with total transparency. It's rare to find a company that values honesty and community trust so highly in real estate.",
    avatar: "https://i.pravatar.cc/150?u=fatuma"
  },
  {
    name: "Dr. Ibrahim M.",
    role: "Medical Practitioner",
    content: "I highly recommend Mabsa Group for anyone looking for ethical and Halal-compliant land investments. Their 0% interest policy was the deciding factor for me. Everything from site visits to title transfer was seamless.",
    avatar: "https://i.pravatar.cc/150?u=ibrahim"
  }
];

const Testimonials = () => {
  return (
    <Section id="testimonials" bg="bg-stone-50">

      <div className="max-w-3xl mx-auto text-center mb-12">
        <div className="uppercase text-gold-600 font-bold tracking-widest text-xs mb-3 inline-block px-4 py-1 bg-gold-50 rounded-full">
          Voices of Our Community
        </div>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Trust &amp; Experience
        </h2>
        <p className="text-sm sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
          Hear from those who have already secured their future with us through our ethical, transparent, and interest-free investment model.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white p-6 sm:p-8 rounded-3xl shadow-soft border border-gray-100 hover:shadow-premium transition-all duration-500 flex flex-col justify-between group"
          >
            <div>

              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 text-gold-500 fill-gold-500 mr-0.5" />
                ))}
              </div>
              <Quote className="w-8 h-8 text-brand-50 mb-4 group-hover:text-gold-100 transition-colors" />
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>
            </div>

            <div className="flex items-center pt-5 border-t border-gray-100 mt-auto gap-3">
              <div className="w-12 h-12 rounded-full border-2 border-gold-100 overflow-hidden flex-shrink-0 group-hover:border-gold-500 transition-colors">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-full h-full rounded-full object-cover grayscale opacity-80"
                />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm leading-tight">{testimonial.name}</h4>
                <p className="text-gold-600 text-xs font-bold uppercase tracking-wider">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Testimonials;
