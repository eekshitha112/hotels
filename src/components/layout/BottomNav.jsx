import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Search, Heart, User } from 'lucide-react';

export const BottomNav = () => {
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border flex justify-around py-2 px-4 md:hidden z-50 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
      <div onClick={() => navigate('/')} className="flex flex-col items-center gap-1 text-[#C9A45C] cursor-pointer">
        <Home size={20} strokeWidth={2.5} />
        <span className="text-[10px] font-medium">Explore</span>
      </div>
      <div onClick={() => navigate('/search')} className="flex flex-col items-center gap-1 text-text-secondary hover:text-text-primary cursor-pointer">
        <Search size={20} strokeWidth={2} />
        <span className="text-[10px] font-medium">Search</span>
      </div>
      <div onClick={() => navigate('/search')} className="flex flex-col items-center gap-1 text-text-secondary hover:text-text-primary cursor-pointer">
        <Heart size={20} strokeWidth={2} />
        <span className="text-[10px] font-medium">Wishlist</span>
      </div>
      <div onClick={() => navigate('/login')} className="flex flex-col items-center gap-1 text-text-secondary hover:text-text-primary cursor-pointer">
        <User size={20} strokeWidth={2} />
        <span className="text-[10px] font-medium">Login</span>
      </div>
    </nav>
  );
};
