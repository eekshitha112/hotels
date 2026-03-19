import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, CalendarCheck, HelpCircle, Star } from 'lucide-react';

const features = [
  { icon: ShieldCheck, title: 'Secure Booking', desc: 'Protected by our 100% money back guarantee on strict conditions.' },
  { icon: CalendarCheck, title: 'Flexible Cancellations', desc: 'No cancel fees for up to 48 hours for verified properties.' },
  { icon: Star, title: 'Tailored Luxury', desc: 'Pre-vetted premium accommodations reviewed daily.' },
];

export const WhyChooseUs = () => {
  return (
    <div className="bg-background-secondary py-16 px-4 md:px-12 mt-12 mb-12 rounded-airbnb-lg max-w-7xl mx-auto border border-border">
      <div className="text-center mb-10">
        <h2 className="text-2xl font-bold font-sans text-text-primary">Why Travel With Us?</h2>
        <p className="text-xs text-text-secondary mt-1 font-light">Experience luxury without compromise.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {features.map((item, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -5 }}
            className="bg-white p-6 rounded-airbnb-lg border border-border flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all duration-200"
          >
            <div className="bg-primary bg-opacity-10 p-4 rounded-xl text-primary mb-4 w-fit">
              <item.icon size={28} strokeWidth={1.5} />
            </div>
            <h3 className="font-semibold text-text-primary text-sm">{item.title}</h3>
            <p className="text-xs text-text-secondary mt-1.5 font-light leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
