import React from 'react';
import { Flame, Umbrella, TreeDeciduous, Building, Mountain, Ship } from 'lucide-react';

const categories = [
  { icon: Flame, label: 'Trending' },
  { icon: Umbrella, label: 'Beachfront' },
  { icon: TreeDeciduous, label: 'Cabins' },
  { icon: Building, label: 'Mansions' },
  { icon: Mountain, label: 'Views' },
  { icon: Ship, label: 'Boats' },
];

export const Categories = () => {
  return (
    <div className="flex items-center gap-8 overflow-x-auto px-4 md:px-12 py-4 no-scrollbar border-b border-border bg-white">
      {categories.map((item, index) => (
        <div 
          key={index} 
          className={`flex flex-col items-center gap-1 text-text-secondary hover:text-text-primary cursor-pointer border-b-2 border-transparent hover:border-text-primary pb-2 flex-shrink-0 transition-all duration-200 ${index === 0 ? 'text-text-primary border-text-primary' : ''}`}
        >
          <item.icon size={24} strokeWidth={1.5} />
          <span className="text-xs font-medium whitespace-nowrap">{item.label}</span>
        </div>
      ))}
    </div>
  );
};
