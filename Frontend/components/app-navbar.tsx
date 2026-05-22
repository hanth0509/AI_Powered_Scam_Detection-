'use client'

import { Bell, User, Search } from 'lucide-react'
import { useState } from 'react'

export function AppNavbar() {
  const [showNotifications, setShowNotifications] = useState(false)

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-30">
      <div className="px-6 py-4 flex items-center justify-between gap-4">
        {/* Search bar */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input
              type="text"
              placeholder="Search threats, URLs, or messages..."
              className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-lg hover:bg-secondary transition-colors relative"
            >
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-12 w-80 bg-card border border-border rounded-lg shadow-lg p-4 z-40">
                <h3 className="font-semibold mb-3">Recent Alerts</h3>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  <div className="p-3 rounded-lg bg-secondary border border-destructive/20 border-l-2 border-l-destructive">
                    <p className="text-sm font-medium text-destructive">Phishing Detected</p>
                    <p className="text-xs text-muted-foreground mt-1">High-risk URL identified 2 min ago</p>
                  </div>
                  <div className="p-3 rounded-lg bg-secondary border border-warning/20 border-l-2 border-l-warning">
                    <p className="text-sm font-medium text-warning">Suspicious Message</p>
                    <p className="text-xs text-muted-foreground mt-1">SMS pattern matched known scam 5 min ago</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User menu */}
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary transition-colors">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <User size={18} className="text-primary-foreground" />
            </div>
            <span className="text-sm font-medium hidden sm:block">User</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
