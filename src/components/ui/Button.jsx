import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Button = ({ children, className, variant = 'primary', ...props }) => {
  const baseStyle = "font-medium px-4 py-3 rounded-airbnb transition-all duration-200 active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: 'bg-[#C9A45C] hover:bg-[#B39250] text-white shadow-sm transition-all focus:ring-[#C9A45C]',
    secondary: "bg-white border border-border hover:bg-background-secondary text-text-primary",
    ghost: "bg-transparent hover:bg-background-secondary text-text-primary",
    danger: "bg-red-500 hover:bg-red-600 text-white",
  };

  const handleClick = (e) => {
    if (!props.onClick && props.type !== 'submit') {
      console.warn('Button clicked has no function attached! Fix dead interaction block.', e.target);
    }
    if (props.onClick) {
      props.onClick(e);
    }
  };

  return (
    <button 
      className={twMerge(baseStyle, variants[variant], className)} 
      {...props}
      onClick={handleClick}
    >
      {children}
    </button>
  );
};
