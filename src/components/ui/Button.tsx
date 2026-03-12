import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
};

// ADD THE WORD "function" RIGHT HERE! 👇
export default function Button({ 
  children, 
  variant = "primary", 
  size = "default", 
  className = "", 
  ...props 
}: ButtonProps) {
  const baseStyle = "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:pointer-events-none disabled:opacity-50 active:scale-95";
  
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/25",
    secondary: "bg-white text-slate-900 border border-slate-200 hover:bg-slate-100 dark:bg-white/5 dark:text-white dark:border-white/10 dark:hover:bg-white/10",
    ghost: "hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300",
    link: "text-indigo-600 underline-offset-4 hover:underline dark:text-indigo-400"
  };
  
  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 px-3",
    lg: "h-12 px-8 text-base",
    icon: "h-10 w-10"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
}