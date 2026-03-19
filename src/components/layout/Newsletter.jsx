import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';

export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubscribe = () => {
    setError('');
    setSuccess('');

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return setError('Enter a valid email');
    }

    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('nestly_subscriber', email);
      setSuccess('Subscribed successfully!');
      setEmail('');
      setLoading(false);
      
      setTimeout(() => setSuccess(''), 3000);
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 bg-gradient-to-br from-primary via-[#6C5CE7] to-indigo-600 mt-16 mb-16 rounded-3xl flex flex-col items-center text-center shadow-lg text-white">
      <h2 className="text-2xl md:text-3xl font-bold font-sans tracking-tight"> Get Exclusive Deals & Hidden Gems</h2>
      <p className="text-sm font-light text-white/90 mt-2 max-w-sm leading-relaxed">
        Stay updated on private villas and resort discounts curated weekly.
      </p>

      {error && <div className="mt-4 bg-red-500/20 text-white px-4 py-2 rounded-lg text-sm border border-red-500/50">{error}</div>}
      {success && <div className="mt-4 bg-green-500/20 text-white px-4 py-2 rounded-lg text-sm border border-green-500/50">{success}</div>}

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-6 flex flex-col sm:flex-row gap-3 w-full max-w-md bg-white p-1 rounded-2xl shadow-sm relative z-10"
      >
        <input 
          type="email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubscribe()}
          placeholder="Enter your email" 
          className="flex-1 px-4 py-3 rounded-xl border-0 focus:outline-none text-[#222222] text-sm inset-ring-0 w-full"
        />
        <Button 
          onClick={handleSubscribe} 
          disabled={loading}
          className={`bg-[#C9A45C] hover:bg-[#B39250] text-white rounded-xl font-bold uppercase tracking-wider px-8 py-3.5 text-xs transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer ${loading ? 'opacity-80' : ''}`}
        >
          {loading ? 'Sending...' : 'Subscribe'}
        </Button>
      </motion.div>
    </div>
  );
};
