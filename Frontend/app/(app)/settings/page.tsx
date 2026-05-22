'use client'

import { useState } from 'react'
import { User, Key, Bell, Shield, LogOut, Copy, Eye, EyeOff } from 'lucide-react'

export default function SettingsPage() {
  const [showApiKey, setShowApiKey] = useState(false)
  const [notifications, setNotifications] = useState({
    criticalAlerts: true,
    weeklyReport: true,
    newFeatures: false,
    productUpdates: false,
  })
  const [theme, setTheme] = useState('dark')

  const apiKey = 'pg_live_1234567890abcdefghijklmnopqrst'
  const apiKeyMasked = 'pg_live_' + '*'.repeat(apiKey.length - 8)

  return (
    <div className="space-y-8 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
      </div>

      {/* Profile Section */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center gap-3">
          <User size={24} className="text-primary" />
          <h2 className="text-lg font-bold">Profile</h2>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <input
              type="text"
              defaultValue="John Doe"
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input
              type="email"
              defaultValue="john@example.com"
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Phone Number (Optional)</label>
            <input
              type="tel"
              placeholder="+1 (555) 000-0000"
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2 px-4 rounded-lg transition-colors">
            Save Changes
          </button>
        </div>
      </div>

      {/* Security Section */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center gap-3">
          <Shield size={24} className="text-primary" />
          <h2 className="text-lg font-bold">Security</h2>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-3">Change Password</label>
            <div className="space-y-3">
              <input
                type="password"
                placeholder="Current password"
                className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="password"
                placeholder="New password"
                className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="password"
                placeholder="Confirm new password"
                className="w-full px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <button className="mt-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2 px-4 rounded-lg transition-colors">
              Update Password
            </button>
          </div>

          <div className="pt-4 border-t border-border">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4" />
              <span className="text-sm font-medium">Enable two-factor authentication</span>
            </label>
            <p className="text-xs text-muted-foreground mt-2">Adds an extra layer of security to your account</p>
          </div>
        </div>
      </div>

      {/* API Keys Section */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center gap-3">
          <Key size={24} className="text-primary" />
          <h2 className="text-lg font-bold">API Keys</h2>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-sm text-muted-foreground">Use API keys to integrate PhishGuard with your applications</p>
          <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg border border-border">
            <code className="flex-1 text-sm font-mono text-primary">{showApiKey ? apiKey : apiKeyMasked}</code>
            <button
              onClick={() => setShowApiKey(!showApiKey)}
              className="p-2 hover:bg-muted rounded transition-colors"
            >
              {showApiKey ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
            <button className="p-2 hover:bg-muted rounded transition-colors">
              <Copy size={16} />
            </button>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 bg-primary/10 hover:bg-primary/20 text-primary font-semibold py-2 px-4 rounded-lg transition-colors">
              Regenerate Key
            </button>
            <button className="bg-destructive/10 hover:bg-destructive/20 text-destructive font-semibold py-2 px-4 rounded-lg transition-colors">
              Revoke
            </button>
          </div>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center gap-3">
          <Bell size={24} className="text-primary" />
          <h2 className="text-lg font-bold">Notifications</h2>
        </div>
        <div className="p-6 space-y-4">
          {Object.entries(notifications).map(([key, value]) => (
            <label key={key} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={value}
                onChange={(e) => setNotifications({ ...notifications, [key]: e.target.checked })}
                className="w-4 h-4"
              />
              <span className="text-sm font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Theme Section */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h2 className="text-lg font-bold">Appearance</h2>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-3">Theme</label>
            <div className="flex gap-3">
              {['dark', 'light', 'auto'].map((themeOption) => (
                <label key={themeOption} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="theme"
                    value={themeOption}
                    checked={theme === themeOption}
                    onChange={(e) => setTheme(e.target.value)}
                    className="w-4 h-4"
                  />
                  <span className="text-sm font-medium capitalize">{themeOption}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-destructive/5 border border-destructive/20 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-destructive/20">
          <h2 className="text-lg font-bold text-destructive">Danger Zone</h2>
        </div>
        <div className="p-6 space-y-4">
          <button className="flex items-center gap-2 bg-destructive/10 hover:bg-destructive/20 text-destructive font-semibold py-2 px-4 rounded-lg transition-colors w-full justify-center">
            <LogOut size={18} />
            Logout All Devices
          </button>
          <button className="w-full bg-destructive/10 hover:bg-destructive/20 text-destructive font-semibold py-2 px-4 rounded-lg transition-colors">
            Delete Account
          </button>
          <p className="text-xs text-muted-foreground">Deleting your account is permanent and cannot be undone.</p>
        </div>
      </div>
    </div>
  )
}
