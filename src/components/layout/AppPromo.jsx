import React from 'react';
import { motion } from 'framer-motion';

export const AppPromo = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-16 bg-gradient-to-r from-blue-50 to-indigo-50 mt-12 mb-12 rounded-airbnb-lg flex flex-col md:flex-row items-center justify-between gap-8 border border-border">
      <div className="flex flex-col gap-3 text-left max-w-md">
        <span className="text-xs font-bold uppercase text-primary">Better on the go</span>
        <h2 className="text-2xl md:text-3xl font-bold font-sans tracking-tight text-text-primary">Download the Nestly app</h2>
        <p className="text-sm font-light text-text-secondary leading-relaxed mb-4">
          Enjoy live booking alerts, saved quicklists, and streamlined direct chats with premium concierge support.
        </p>
        
        <div className="flex gap-4">
          <button 
             onClick={() => window.open('https://www.apple.com/app-store/', '_blank')} 
             className="bg-black hover:bg-gray-800 text-white flex items-center gap-2 px-4 py-2.5 rounded-xl cursor-pointer active:scale-95 transition-all"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M17.1 12.6c0-1.8 1.5-2.7 1.5-2.7-.9-1.2-2.3-1.4-2.7-1.4-1-.1-2 .5-2.5.5-.5 0-1.4-.4-2.2-.4-1.1 0-2.2.6-2.7 1.6-1.1 2.1-.3 5.3.8 6.9.5.8 1.2 1.6 2 1.6.8 0 1.1-.5 2.1-.5s1.3.5 2.1.5c.9 0 1.5-.7 2-1.5.6-.8.8-1.7.9-1.7-.1-.1-1.3-.5-1.3-2.3zm-2.4-5.3c.4-.6.7-1.3.6-2.1-.7 0-1.6.5-2.1 1-.4.5-.8 1.3-.7 2 .8.1 1.7-.4 2.2-.9z"/></svg>
            <div className="text-left"><p className="text-[10px] font-bold">App Store</p></div>
          </button>
          
          <button 
             onClick={() => window.open('https://play.google.com/store', '_blank')} 
             className="bg-black hover:bg-gray-800 text-white flex items-center gap-2 px-4 py-2.5 rounded-xl cursor-pointer active:scale-95 transition-all"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M3 20.5V3.5C3 2.9 3.5 2.5 4 2.5C4.2 2.5 4.3 2.5 4.5 2.6L18.8 11.3C19.2 11.5 19.3 12 19.1 12.4C19 12.6 18.9 12.7 18.8 12.7L4.5 21.4C4.1 21.6 3.6 21.5 3.4 21.1C3.1 20.9 3 20.7 3 20.5Z"/></svg>
            <div className="text-left"><p className="text-[10px] font-bold uppercase">Google Play</p></div>
          </button>
        </div>
      </div>

      <div className="relative aspect-video max-w-sm rounded-airbnb overflow-hidden shadow-2xl border border-border">
         <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80" alt="App Preview" className="object-cover w-full h-full" />
      </div>
    </div>
  );
};
