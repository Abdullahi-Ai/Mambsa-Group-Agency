import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  href, 
  onClick,
  icon: Icon,
  ...props 
}) => {
  const baseClasses = "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-lg active:scale-95";

  const variants = {
    primary: "bg-brand-950 text-white hover:bg-brand-800 shadow-md hover:shadow-xl",
    secondary: "bg-gold-500 text-brand-950 hover:bg-gold-400 shadow-md hover:shadow-xl",
    outline: "border-2 border-brand-950 text-brand-950 hover:bg-brand-50",
    whatsapp: "bg-[#25D366] text-white hover:bg-[#128C7E] shadow-md hover:shadow-xl",
    ghost: "text-gray-600 hover:text-brand-950 hover:bg-brand-50"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {Icon && <Icon className="w-5 h-5 mr-2" />}
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes} {...props}>
      {Icon && <Icon className="w-5 h-5 mr-2" />}
      {children}
    </button>
  );
};

export default Button;
