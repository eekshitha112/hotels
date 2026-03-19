import React, { useState } from 'react';
import { Heart, Star } from 'lucide-react';

export const HotelCard = ({ hotel }) => {
  const [wishlist, setWishlist] = useState(false);

  return (
    <div className="flex flex-col gap-2 group cursor-pointer relative">
      <div className="relative aspect-square w-full rounded-airbnb-lg overflow-hidden border border-border">
        <img 
          src={hotel.image} 
          alt={hotel.name} 
          className="object-cover w-full h-full group-hover:scale-105 transition-all duration-500"
        />
        <button 
          onClick={(e) => { 
            e.preventDefault(); 
            e.stopPropagation(); 
            setWishlist(!wishlist); 
          }} 
          className="absolute top-3 right-3 text-white hover:scale-110 active:scale-95 transition-transform duration-200 cursor-pointer z-10"
        >
          <Heart size={20} fill={wishlist ? '#FF385C' : 'rgba(0,0,0,0.3)'} stroke={wishlist ? '#FF385C' : 'white'} strokeWidth={2} className="transition-all" />
        </button>
      </div>

      <div className="flex justify-between items-start mt-1">
        <h3 className="font-semibold text-text-primary text-[15px]">{hotel.location}</h3>
        <span className="flex items-center gap-1 text-sm text-text-primary">
          <Star size={14} fill="currentColor" className="text-yellow-500" /> {hotel.rating}
        </span>
      </div>
      
      <p className="text-text-secondary text-sm font-light -mt-1">{hotel.distance || '1,234 km away'}</p>
      <p className="text-text-secondary text-sm font-light">{hotel.dates || 'Mar 18 – 23'}</p>
      
      <p className="text-text-primary font-semibold text-sm mt-1">
        ₹{hotel.price} <span className="font-light text-text-secondary">night</span>
      </p>
    </div>
  );
};
