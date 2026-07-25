import React from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export const Button = React.forwardRef(({
  className,
  variant = 'default',
  size = 'default',
  loading = false,
  disabled,
  children,
  ...props
}, ref) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none";
  
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 shadow-enterprise dark:bg-blue-600 dark:hover:bg-blue-500",
    secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200 active:bg-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700",
    outline: "border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800",
    ghost: "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
    danger: "bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-enterprise dark:bg-red-600 dark:hover:bg-red-500",
  };

  const sizes = {
    sm: "h-8 px-3 text-xs rounded-[10px]",
    default: "h-10 px-4 py-2 text-sm rounded-[10px]",
    lg: "h-12 px-6 text-base rounded-[10px]",
    icon: "h-9 w-9 p-0 rounded-[10px]",
  };

  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin text-current" />
          <span>{children}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
});

Button.displayName = "Button";
