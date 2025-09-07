import React from 'react'

const base =
  'inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background'

const variants = {
  default: 'bg-black text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90',
  outline: 'border border-input bg-transparent hover:bg-gray-100 dark:hover:bg-gray-900',
  ghost: 'hover:bg-gray-100 dark:hover:bg-gray-900',
  destructive: 'bg-red-600 text-white hover:bg-red-700',
}

export function Button({ variant = 'default', className = '', ...props }) {
  return <button className={`${base} ${variants[variant] || ''} ${className}`} {...props} />
}

export default Button
