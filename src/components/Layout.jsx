import React from 'react'
import { Button } from './ui/Button'

export function Layout({ title = 'Product Dashboard', sidebar = null, actions = null, children }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-black dark:text-white">
      <div className="md:grid md:grid-cols-[240px_1fr]">
        <aside className="hidden md:block h-screen sticky top-0 border-r dark:border-gray-800 p-4">
          <div className="text-xl font-bold mb-4">Weecom</div>
          {sidebar}
        </aside>
        <main className="min-h-screen">
          <header className="sticky top-0 z-10 border-b dark:border-gray-800 bg-white/80 dark:bg-black/60 backdrop-blur">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
              <div className="text-lg font-semibold">{title}</div>
              <div className="flex items-center gap-2">
                {actions}
                <Button variant="outline" className="md:hidden">Menu</Button>
              </div>
            </div>
          </header>
          <div className="max-w-6xl mx-auto px-4 py-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default Layout
