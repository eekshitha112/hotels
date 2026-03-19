import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Chrome, Apple, Facebook } from 'lucide-react';

export const LoginPage = () => {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const userStr = localStorage.getItem('nestly_user');
      if (userStr) {
        const user = JSON.parse(userStr);
        if (user && user.isLoggedIn) {
          navigate('/');
        }
      }
    } catch(e) {}
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!identifier.trim() || !password.trim()) {
      setError('Please enter both identifier and password.');
      return;
    }

    if (password.length < 6) {
      setError('Enter valid credentials');
      return;
    }

    let isValid = false;
    const isOnlyNumbers = /^\d+$/.test(identifier.trim());

    if (identifier.includes('@')) {
      // Email
      isValid = identifier.includes('@');
    } else if (isOnlyNumbers) {
      // Phone
      isValid = identifier.trim().length === 10;
    } else {
      // Username
      isValid = identifier.trim().length >= 3;
    }

    if (!isValid) {
      setError('Enter valid credentials');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('nestly_user', JSON.stringify({ 
        identifier: identifier.trim(), 
        isLoggedIn: true 
      }));
      setLoading(false);
      navigate('/');
    }, 1000);
  };

  const handleSocialLogin = (provider) => {
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('nestly_user', JSON.stringify({ 
        identifier: `${provider}@nestly.com`, 
        isLoggedIn: true 
      }));
      setLoading(false);
      navigate('/');
    }, 800);
  };

  return (
    <div className="bg-white min-h-screen flex flex-col items-center pt-16 px-4">
      {/* Logo */}
      <div 
        onClick={() => navigate('/')}
        className="flex justify-center items-center gap-1.5 cursor-pointer text-[#0050FF] mb-12 hover:opacity-90 transition-opacity"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="h-8 w-8 fill-current">
          <path d="M29.56 19.35a5.11 5.11 0 0 1-2.91 1.41M16 4.3C10.63 4.3 6.3 8.63 6.3 14c0 3.25 1.63 6.13 4.14 7.85l-.01.01c.21.15.42.31.64.44l.02.01c2.11 1.25 4.6 1.99 7.21 1.99 2.61 0 5.1-.74 7.21-1.99l.02-.01c.22-.13.43-.29.64-.44l-.01-.01c2.51-1.72 4.14-4.6 4.14-7.85 0-5.37-4.33-9.7-9.7-9.7zm0 2.2a7.51 7.51 0 0 1 7.5 7.5c0 2.2-1 4.2-2.6 5.5l-.2.1c-1.3.8-2.9 1.4-4.7 1.4s-3.4-.6-4.7-1.4l-.2-.1a6.7 6.7 0 0 1-2.6-5.5c0-4.1 3.4-7.5 7.5-7.5z"/>
        </svg>
        <span className="font-bold text-2xl tracking-tight text-text-primary">nestly</span>
      </div>

      <div className="max-w-[400px] w-full text-center">
        <h1 className="text-[28px] font-bold text-text-primary mb-3 tracking-tight">Sign in or create an account</h1>
        <p className="text-[15px] text-text-secondary font-light mb-8 leading-relaxed">
          Unlock exclusive member pricing, manage bookings seamlessly, and save your favorite premium stays worldwide.
        </p>

        {/* Primary Button */}
        <button 
          onClick={() => handleSocialLogin('google')}
          disabled={loading}
          className="flex items-center justify-center gap-3 w-full bg-[#0050FF] hover:bg-[#003db3] text-white py-3.5 rounded-full font-semibold text-[15px] transition-all duration-200 cursor-pointer shadow-sm mb-6 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <Chrome size={20} className="text-white" /> Continue with Google
        </button>

        {/* Divider */}
        <div className="relative flex items-center mb-6">
          <div className="flex-grow border-t border-border"></div>
          <span className="flex-shrink mx-4 text-xs tracking-wider text-text-secondary uppercase font-semibold">or</span>
          <div className="flex-grow border-t border-border"></div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4 mb-6 text-left">
          <div>
            <label className="block text-xs font-bold text-text-primary uppercase mb-1.5 tracking-wider">Email / Username / Phone</label>
            <input 
              type="text" 
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Enter email, username, or phone" 
              className={`w-full border ${error && !identifier.trim() ? 'border-red-500 bg-red-50/50' : 'border-[#4b4b4b]'} p-3.5 rounded-xl text-[15px] text-text-primary placeholder:text-text-secondary outline-none focus:ring-2 focus:ring-[#0050FF]/20 focus:border-[#0050FF] transition-all`}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-text-primary uppercase mb-1.5 tracking-wider">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password" 
              className={`w-full border ${error && (!password.trim() || password.length < 6) ? 'border-red-500 bg-red-50/50' : 'border-[#4b4b4b]'} p-3.5 rounded-xl text-[15px] text-text-primary placeholder:text-text-secondary outline-none focus:ring-2 focus:ring-[#0050FF]/20 focus:border-[#0050FF] transition-all`}
            />
          </div>

          {error && <p className="text-xs text-red-500 font-semibold mt-1 ml-1">{error}</p>}

          <button 
            type="submit"
            disabled={loading || !identifier.trim() || !password.trim()}
            className="w-full bg-[#0050FF] hover:bg-[#003db3] text-white py-3.5 rounded-full font-semibold text-[15px] transition-all duration-200 cursor-pointer shadow-sm mt-2 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Other Options */}
        <div className="flex flex-col gap-3.5">
           <button onClick={() => !loading && handleSocialLogin('apple')} disabled={loading} className="disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 w-full border border-[#4b4b4b] hover:bg-background-secondary text-text-primary py-3.5 rounded-full font-semibold text-[15px] transition-all duration-200 cursor-pointer">
             <Apple size={20} /> Continue with Apple
           </button>
           <button onClick={() => !loading && handleSocialLogin('facebook')} disabled={loading} className="disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 w-full border border-[#4b4b4b] hover:bg-background-secondary text-text-primary py-3.5 rounded-full font-semibold text-[15px] transition-all duration-200 cursor-pointer">
             <Facebook size={20} className="text-[#1877F2]" /> Continue with Facebook
           </button>
        </div>

      </div>
    </div>
  );
};
