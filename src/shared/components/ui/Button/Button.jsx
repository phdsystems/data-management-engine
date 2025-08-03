import React from "react"
import { clsx } from "clsx"

const Button = ({ 
  children, 
  onClick, 
  variant = "default", 
  size = "default",
  icon,
  className = "",
  disabled = false,
  type = "button",
  ...props 
}) => {
  const baseClasses = "inline-flex items-center font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2"
  
  const variants = {
    default: "border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-blue-500",
    primary: "border border-transparent text-white bg-blue-600 hover:bg-blue-700 focus:ring-blue-500",
    success: "border border-transparent text-white bg-green-600 hover:bg-green-700 focus:ring-green-500",
    danger: "border border-transparent text-white bg-red-600 hover:bg-red-700 focus:ring-red-500",
  }
  
  const sizes = {
    small: "px-2.5 py-1.5 text-xs",
    default: "px-4 py-2 text-sm",
    large: "px-6 py-3 text-base",
  }
  
  const classes = clsx(
    baseClasses,
    variants[variant],
    sizes[size],
    disabled && "opacity-50 cursor-not-allowed",
    className
  )
  
  return (
    <button
      type={type}
      className={classes}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  )
}

export default Button
