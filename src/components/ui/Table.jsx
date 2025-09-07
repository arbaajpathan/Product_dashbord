import React from 'react'

export function Table({ className = '', ...props }) {
  return <table className={`w-full caption-bottom text-sm ${className}`} {...props} />
}

export function Thead({ className = '', ...props }) {
  return <thead className={`[&_tr]:border-b ${className}`} {...props} />
}

export function Tbody({ className = '', ...props }) {
  return <tbody className={`[&_tr:last-child]:border-0 ${className}`} {...props} />
}

export function Tr({ className = '', ...props }) {
  return <tr className={`border-b transition-colors hover:bg-gray-50 dark:hover:bg-gray-900 ${className}`} {...props} />
}

export function Th({ className = '', ...props }) {
  return <th className={`h-10 px-4 text-left align-middle font-medium text-gray-500 dark:text-gray-400 ${className}`} {...props} />
}

export function Td({ className = '', ...props }) {
  return <td className={`p-4 align-middle ${className}`} {...props} />
}

export default Table
