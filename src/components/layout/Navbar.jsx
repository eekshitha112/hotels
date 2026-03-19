import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../ui/Button';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // On non-landing pages, always show the solid navbar
  const isLandingPage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Force solid style on non-landing pages
  const showSolid = !isLandingPage || isScrolled;

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] px-6 md:px-16 py-4 flex items-center justify-between transition-all duration-300 ${showSolid ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-border' : 'bg-transparent text-white'}`}>
      {/* Logo */}
      <div 
        onClick={() => navigate('/')}
        className={`flex items-center gap-1 cursor-pointer transition-colors relative z-10 pointer-events-auto ${showSolid ? 'text-[#C9A45C]' : 'text-white'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="h-7 w-7 fill-current">
          <path d="M29.56 19.35a5.11 5.11 0 0 1-2.91 1.41M16 4.3C10.63 4.3 6.3 8.63 6.3 14c0 3.25 1.63 6.13 4.14 7.85l-.01.01c.21.15.42.31.64.44l.02.01c2.11 1.25 4.6 1.99 7.21 1.99 2.61 0 5.1-.74 7.21-1.99l.02-.01c.22-.13.43-.29.64-.44l-.01-.01c2.51-1.72 4.14-4.6 4.14-7.85 0-5.37-4.33-9.7-9.7-9.7zm0 2.2a7.51 7.51 0 0 1 7.5 7.5c0 2.2-1 4.2-2.6 5.5l-.2.1c-1.3.8-2.9 1.4-4.7 1.4s-3.4-.6-4.7-1.4l-.2-.1a6.7 6.7 0 0 1-2.6-5.5c0-4.1 3.4-7.5 7.5-7.5z"/>
        </svg>
        <span className="font-bold text-xl tracking-tight">nestly</span>
      </div>

      {/* Right Menu */}
      <div className="flex items-center gap-4 relative z-10 pointer-events-auto">
        {(() => {
          try {
            const userStr = localStorage.getItem('nestly_user');
            if (userStr) {
              const user = JSON.parse(userStr);
              if (user && user.isLoggedIn) {
                return (
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => navigate('/dashboard')}
                      className={`font-semibold text-[13px] tracking-wide cursor-pointer transition-colors ${showSolid ? 'text-text-primary hover:text-[#C9A45C]' : 'text-white hover:text-white/80'}`}
                    >
                      {user.identifier ? (user.identifier.length > 12 ? user.identifier.substring(0,10)+'..' : user.identifier) : 'Dashboard'}
                    </button>
                    <button 
                      onClick={() => {
                        localStorage.removeItem('nestly_user');
                        navigate('/login');
                      }}
                      className={`text-[12px] font-medium cursor-pointer transition-colors ${showSolid ? 'text-text-secondary hover:text-red-500' : 'text-white/70 hover:text-white'}`}
                    >
                      Logout
                    </button>
                  </div>
                );
              }
            }
          } catch(e) {}
          return (
            <button 
              onClick={() => navigate('/login')}
              className={`px-5 py-2 rounded-full font-semibold text-[13px] tracking-wide cursor-pointer transition-all duration-300 ${showSolid ? 'border border-border text-text-primary hover:bg-background-secondary' : 'border border-white/30 text-white hover:bg-white/20 backdrop-blur-sm'}`}
            >
              Login / Signup
            </button>
          );
        })()}
        
        <Button 
          onClick={() => { 
            try { 
              const userStr = localStorage.getItem('nestly_user');
              let loggedIn = false;
              if (userStr) {
                const userObj = JSON.parse(userStr);
                if (userObj && userObj.isLoggedIn) loggedIn = true;
              }
              if (!loggedIn) {
                navigate('/login');
              } else {
                navigate('/search');
              }
            } catch (e) {
              navigate('/login');
            } 
          }} 
          className={`px-6 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-300 cursor-pointer ${showSolid ? 'bg-[#C9A45C] hover:bg-[#B39250] text-white shadow-sm' : 'bg-white/20 backdrop-blur-md hover:bg-white/30 text-white border border-white/20'}`}
        >
          Book Now
        </Button>
      </div>
    </header>
  );
};

