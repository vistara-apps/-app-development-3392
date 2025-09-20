import React from 'react'
import { Music, Search, Users, User, Settings } from 'lucide-react'

export function AppShell({ children, activeTab, onTabChange, variant = 'default' }) {
  const tabs = [
    { id: 'recognize', icon: Music, label: 'Recognize' },
    { id: 'recommendations', icon: Search, label: 'Discover' },
    { id: 'community', icon: Users, label: 'Community' },
    { id: 'profile', icon: User, label: 'Profile' }
  ]

  if (variant === 'minimal') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500">
        <div className="container mx-auto px-4 py-8">
          {children}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen gradient-bg flex flex-col">
      {/* Header */}
      <header className="glass-effect p-4 mb-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
              <Music className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">MelodyMatch</h1>
          </div>
          <Settings className="w-6 h-6 text-white/70 hover:text-white cursor-pointer transition-colors" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 glass-effect border-t border-white/20">
        <div className="container mx-auto px-4">
          <div className="flex justify-around py-2">
            {tabs.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => onTabChange(id)}
                className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 ${
                  activeTab === id
                    ? 'text-accent bg-white/20'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </div>
  )
}