import React, { useEffect, useRef } from 'react'
import { Button } from './Button'

export function Dialog({ open, onOpenChange, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open) {
      if (!dialog.open) dialog.showModal()
    } else {
      if (dialog.open) dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={() => onOpenChange?.(false)}
      className="backdrop:bg-black/50 rounded-lg p-0 w-full max-w-lg"
    >
      {children}
    </dialog>
  )
}

export function DialogHeader({ className = '', ...props }) {
  return <div className={`px-6 py-4 border-b dark:border-gray-800 ${className}`} {...props} />
}

export function DialogTitle({ className = '', ...props }) {
  return <h3 className={`text-lg font-semibold ${className}`} {...props} />
}

export function DialogFooter({ className = '', ...props }) {
  return <div className={`px-6 py-4 flex justify-end gap-2 border-t dark:border-gray-800 ${className}`} {...props} />
}

export function DialogContent({ className = '', ...props }) {
  return <div className={`px-6 py-4 ${className}`} {...props} />
}

export function DialogClose({ children = 'Close', onClick }) {
  return (
    <Button variant="outline" onClick={onClick}>
      {children}
    </Button>
  )
}
