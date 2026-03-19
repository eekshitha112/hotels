import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, Phone, Chrome } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export const LoginModal = ({ isOpen, onClose }) => {
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup' | 'otp'

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div 
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-white/80 backdrop-blur-lg border border-white/20 rounded-airbnb-lg p-8 max-w-sm w-full shadow-airbnb-hover relative"
          onClick={e => e.stopPropagation()}
        >
          {/* Close */}
          <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-text-primary p-1 bg-background-secondary rounded-full">
            <X size={16} />
          </button>

          {/* Header */}
          <h2 className="text-2xl font-bold text-text-primary tracking-tight">
            {authMode === 'login' ? 'Welcome Back' : authMode === 'signup' ? 'Create Account' : 'OTP Login'}
          </h2>
          <p className="text-xs text-text-secondary mt-1 font-light">
            Find your next luxury escape with Nestly.
          </p>

          <form className="flex flex-col gap-3 mt-6" onSubmit={(e) => { 
            e.preventDefault(); 
            onClose(); 
            const email = e.target.querySelector('input[type="email"]')?.value || 'user@nestly.com';
            localStorage.setItem('nestly_user', JSON.stringify({ email: email, name: 'Guest User' }));
            window.location.href = '/dashboard'; 
          }}>
            {authMode === 'signup' && <Input label="Full Name" placeholder="John Doe" />}
            
            {authMode !== 'otp' ? (
              <>
                <Input label="Email Address" type="email" placeholder="name@example.com" />
                <Input label="Password" type="password" placeholder="••••••••" />
              </>
            ) : (
              <Input label="Phone Number" type="tel" placeholder="+91 9876543210" />
            )}

            <Button type="submit" className="w-full mt-2 py-3 bg-primary hover:bg-primary-hover font-semibold text-sm cursor-pointer">
              {authMode === 'login' ? 'Continue' : authMode === 'signup' ? 'Sign up' : 'Send Code'}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative flex py-4 items-center">
            <div className="flex-grow border-t border-border"></div>
            <span className="flex-shrink mx-3 text-xs text-text-secondary font-light">or</span>
            <div className="flex-grow border-t border-border"></div>
          </div>

          {/* Social login */}
          <div className="flex flex-col gap-2">
            <button onClick={() => { 
              onClose(); 
              localStorage.setItem('nestly_user', JSON.stringify({ email: 'google@nestly.com', name: 'Google User' }));
              window.location.href = '/dashboard'; 
            }} type="button" className="flex items-center justify-center gap-3 border border-border bg-white hover:bg-background-secondary py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer">
              <Chrome size={18} className="text-red-500" /> Continue with Google
            </button>
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-text-primary font-light mt-6">
            {authMode === 'login' ? (
              <>
                Don't have an account? <span onClick={() => setAuthMode('signup')} className="underline font-semibold cursor-pointer">Sign up</span><br/>
                <span onClick={() => setAuthMode('otp')} className="underline text-text-secondary cursor-pointer mt-1 inline-block">Login with Phone</span>
              </>
            ) : (
              <> Already have an account? <span onClick={() => setAuthMode('login')} className="underline font-semibold cursor-pointer">Log in</span></>
            )}
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
