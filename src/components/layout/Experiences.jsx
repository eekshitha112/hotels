import React from 'react';
import { motion } from 'framer-motion';

export const Experiences = () => {
  return (
    <div className="px-4 md:px-12 py-12 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white mt-12">
      <div className="relative aspect-video rounded-airbnb-lg overflow-hidden border border-border shadow-md">
        <img 
          src="https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?auto=format&fit=crop&w=800&q=80" 
          alt="Experiences" 
          className="object-cover w-full h-full hover:scale-105 transition-all duration-700" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex flex-col gap-4 text-left justify-center"
      >
        <span className="text-xs font-bold uppercase text-primary tracking-wide">Not Just Stays</span>
        <h2 className="text-2xl md:text-4xl font-bold font-sans tracking-tight text-text-primary">Curated Experiences.</h2>
        <p className="text-sm font-light text-text-secondary leading-relaxed">
          Unlock hidden local adventures, private ocean tours, and customized dining setups with only premium vetted guides. Make memories that last.
        </p>
        <button onClick={() => { try { window.location.href = '/experiences'; } catch (e) {} }} className="underline text-sm font-semibold text-text-primary text-left mt-2 hover:text-primary transition-all cursor-pointer">
          Explore Experiences
        </button>
      </motion.div>
    </div>
  );
};
