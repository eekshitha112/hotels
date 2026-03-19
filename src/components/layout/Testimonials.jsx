import React from 'react';
import { motion } from 'framer-motion';

const reviews = [
  { name: 'Sarah L.', role: 'Travel Blogger', text: 'The Glasshouse was absolutely stunning. Overwater villa made our honeymoon magical.', rating: 5, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
  { name: 'Michael D.', role: 'Family Trip', text: 'Rustic Cabin is definitely cozy. Perfect getaways with stunning alpine views.', rating: 5, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' },
  { name: 'Emma R.', role: 'Weekend Escape', text: 'Stunning designs and layouts. Found premium bookings quickly without bloat.', rating: 4, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' }
];

export const Testimonials = () => {
  return (
    <>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');`}</style>
      <div className="py-16 bg-white max-w-7xl mx-auto px-4 md:px-12 mt-12 mb-12" style={{ fontFamily: "'Inter', sans-serif" }}>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#222222] tracking-tight">What Guests Say</h2>
          <p className="text-sm text-[#888888] mt-2 font-medium">Thousands of five-star stays hosted monthly.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="border border-[#F0F0F0] p-8 rounded-[20px] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] flex flex-col justify-between"
            >
              <p className="text-base text-[#444444] leading-relaxed italic font-normal">"{item.text}"</p>
              
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-[#F0F0F0]">
                <img 
                  src={item.avatar} 
                  onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=150&q=80" }}
                  className="w-12 h-12 rounded-full object-cover border border-[#E5E5E5]" 
                  alt={`${item.name} profile`} 
                />
                <div className="flex flex-col">
                  <p className="font-bold text-[#222222] text-[15px]">{item.name}</p>
                  <p className="text-xs text-[#888888] font-medium">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};
