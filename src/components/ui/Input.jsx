import React from 'react';
import { twMerge } from 'tailwind-merge';

export const Input = ({ label, className, ...props }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-[10px] font-bold text-text-primary uppercase ml-1">{label}</label>}
      <input 
        className={twMerge(
          "px-4 py-3 rounded-airbnb border border-border focus:border-text-primary focus:ring-1 focus:ring-text-primary outline-none transition-all duration-200 text-sm text-text-primary font-light",
          className
        )} 
        {...props}
      />
    </div>
  );
};
