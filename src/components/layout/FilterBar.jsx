import React, { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';

export const FilterBar = () => {
  const [active, setActive] = useState(null);

  const handleFilter = (filter) => {
    setActive(filter);
    setTimeout(() => setActive(null), 800);
  };

  return (
    <div className="flex items-center justify-between px-4 md:px-12 py-3 border-b border-border bg-white sticky top-[64px] z-40 shadow-sm">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        <button onClick={() => handleFilter('price')} className={`flex items-center gap-2 border rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${active === 'price' ? 'border-primary text-primary bg-primary/10' : 'border-border hover:border-text-primary hover:bg-background-secondary'}`}>
          {active === 'price' ? 'Filtering...' : 'Price'}
        </button>
        <button onClick={() => handleFilter('type')} className={`flex items-center gap-2 border rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${active === 'type' ? 'border-primary text-primary bg-primary/10' : 'border-border hover:border-text-primary hover:bg-background-secondary'}`}>
          {active === 'type' ? 'Filtering...' : 'Type of place'}
        </button>
        <button onClick={() => handleFilter('rooms')} className={`flex items-center gap-2 border rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${active === 'rooms' ? 'border-primary text-primary bg-primary/10' : 'border-border hover:border-text-primary hover:bg-background-secondary'}`}>
          {active === 'rooms' ? 'Filtering...' : 'Rooms & beds'}
        </button>
        <button onClick={() => handleFilter('amenities')} className={`hidden md:flex items-center gap-2 border rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${active === 'amenities' ? 'border-primary text-primary bg-primary/10' : 'border-border hover:border-text-primary hover:bg-background-secondary'}`}>
          {active === 'amenities' ? 'Filtering...' : 'Amenities'}
        </button>
      </div>

      <button onClick={() => handleFilter('filters')} className={`flex items-center gap-2 border rounded-xl px-4 py-2 text-sm font-medium transition-all duration-150 cursor-pointer ${active === 'filters' ? 'border-primary text-primary shadow-md' : 'border-border hover:shadow-md'}`}>
        <SlidersHorizontal size={16} className={active === 'filters' ? 'animate-spin' : ''} /> Filters
      </button>
    </div>
  );
};
