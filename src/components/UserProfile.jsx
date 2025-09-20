import React, { useState } from 'react'
import { Settings, Crown, Music, Heart, Users, Edit3, LogOut } from 'lucide-react'
import { UserAvatar } from './UserAvatar'
import { FilterToggle } from './FilterToggle'
import { useUser } from '../context/UserContext'

export function UserProfile() {
  const [activeSection, setActiveSection] = useState('overview')
  const [isEditing, setIsEditing] = useState(false)
  const { 
    user, 
    updateExplicitContentFilter, 
    updatePreferredGenres, 
    setUser 
  } = useUser()

  const [editingGenres, setEditingGenres] = useState(user.preferredGenres)
  const [editingUsername, setEditingUsername] = useState(user.username)

  const availableGenres = [
    'Pop', 'Rock', 'Hip Hop', 'R&B', 'Country', 'Electronic', 
    'Jazz', 'Classical', 'Reggae', 'Blues', 'Folk', 'Indie', 
    'Alternative', 'Punk', 'Metal', 'Funk'
  ]

  const stats = {
    songsIdentified: user.identifiedSongs.length,
    songsLiked: user.listeningHistory.filter(song => song.isLiked).length,
    discussionsCreated: 8, // Mock data
    communityRank: 'Music Explorer'
  }

  const handleSaveChanges = () => {
    updatePreferredGenres(editingGenres)
    setUser(prev => ({ ...prev, username: editingUsername }))
    setIsEditing(false)
  }

  const handleGenreToggle = (genre) => {
    setEditingGenres(prev => 
      prev.includes(genre) 
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    )
  }

  const handleUpgradeSubscription = () => {
    setUser(prev => ({ 
      ...prev, 
      subscriptionStatus: prev.subscriptionStatus === 'free' ? 'premium' : 'free' 
    }))
  }

  const menuItems = [
    { id: 'overview', icon: User, label: 'Overview' },
    { id: 'preferences', icon: Settings, label: 'Preferences' },
    { id: 'subscription', icon: Crown, label: 'Subscription' }
  ]

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="glass-effect p-6 rounded-xl">
        <div className="flex items-center space-x-4 mb-4">
          <UserAvatar user={user} variant="large" withStatus />
          <div className="flex-1">
            {isEditing ? (
              <input
                type="text"
                value={editingUsername}
                onChange={(e) => setEditingUsername(e.target.value)}
                className="text-xl font-bold text-white bg-transparent border-b border-white/30 focus:outline-none focus:border-accent"
              />
            ) : (
              <h2 className="text-xl font-bold text-white">{user.username}</h2>
            )}
            <p className="text-white/70">{user.email}</p>
            <div className="flex items-center space-x-2 mt-2">
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                user.subscriptionStatus === 'premium' 
                  ? 'bg-accent text-white' 
                  : 'bg-white/20 text-white/70'
              }`}>
                {user.subscriptionStatus === 'premium' ? 'Premium' : 'Free'}
              </span>
              <span className="text-white/50 text-sm">{stats.communityRank}</span>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="p-2 glass-effect text-white/70 hover:text-white rounded-lg transition-colors"
          >
            <Edit3 className="w-5 h-5" />
          </button>
        </div>

        {isEditing && (
          <div className="flex space-x-3">
            <button
              onClick={handleSaveChanges}
              className="bg-accent text-white px-4 py-2 rounded-lg font-medium hover:bg-accent/80 transition-colors"
            >
              Save Changes
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="glass-effect text-white/70 hover:text-white px-4 py-2 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex space-x-2 overflow-x-auto">
        {menuItems.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setActiveSection(id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              activeSection === id
                ? 'bg-accent text-white'
                : 'glass-effect text-white/70 hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Content Sections */}
      {activeSection === 'overview' && (
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-effect p-4 rounded-lg text-center">
              <Music className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{stats.songsIdentified}</div>
              <div className="text-white/70 text-sm">Songs Found</div>
            </div>
            <div className="glass-effect p-4 rounded-lg text-center">
              <Heart className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{user.listeningHistory.length}</div>
              <div className="text-white/70 text-sm">Songs Played</div>
            </div>
            <div className="glass-effect p-4 rounded-lg text-center">
              <Users className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{stats.discussionsCreated}</div>
              <div className="text-white/70 text-sm">Discussions</div>
            </div>
            <div className="glass-effect p-4 rounded-lg text-center">
              <Crown className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">Explorer</div>
              <div className="text-white/70 text-sm">Rank</div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass-effect p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {user.identifiedSongs.slice(0, 5).map((song, index) => (
                <div key={`${song.songId}-${index}`} className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">{song.title}</p>
                    <p className="text-white/70 text-sm">{song.artist}</p>
                  </div>
                  <span className="text-white/50 text-sm">Recently identified</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSection === 'preferences' && (
        <div className="space-y-6">
          {/* Music Preferences */}
          <div className="glass-effect p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-white mb-4">Music Preferences</h3>
            <div className="space-y-4">
              <div>
                <label className="text-white font-medium mb-3 block">Favorite Genres</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {availableGenres.map((genre) => (
                    <button
                      key={genre}
                      onClick={() => handleGenreToggle(genre)}
                      className={`p-2 rounded-lg text-sm transition-colors ${
                        (isEditing ? editingGenres : user.preferredGenres).includes(genre)
                          ? 'bg-accent text-white'
                          : 'bg-white/10 text-white/70 hover:bg-white/20'
                      }`}
                      disabled={!isEditing}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Content Filters */}
          <div className="glass-effect p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-white mb-4">Content Filters</h3>
            <div className="space-y-4">
              <FilterToggle
                label="Explicit Content"
                variant="level"
                value={user.explicitContentFilterLevel}
                options={[
                  { value: 'off', label: 'Show All' },
                  { value: 'moderate', label: 'Show with Warning' },
                  { value: 'strict', label: 'Hide Explicit' }
                ]}
                onChange={updateExplicitContentFilter}
              />
            </div>
          </div>
        </div>
      )}

      {activeSection === 'subscription' && (
        <div className="space-y-6">
          {/* Current Plan */}
          <div className="glass-effect p-6 rounded-xl">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-white">Current Plan</h3>
                <p className="text-white/70">
                  {user.subscriptionStatus === 'premium' ? 'Premium - $4.99/month' : 'Free Plan'}
                </p>
              </div>
              <Crown className={`w-6 h-6 ${user.subscriptionStatus === 'premium' ? 'text-accent' : 'text-white/30'}`} />
            </div>

            {user.subscriptionStatus === 'free' ? (
              <div className="space-y-4">
                <div className="text-white/70 text-sm">
                  <p>Free Plan includes:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>3 song recognitions per day</li>
                    <li>Basic recommendations</li>
                    <li>View community discussions</li>
                  </ul>
                </div>
                <button
                  onClick={handleUpgradeSubscription}
                  className="w-full bg-accent text-white py-3 rounded-lg font-semibold hover:bg-accent/80 transition-colors"
                >
                  Upgrade to Premium - $4.99/month
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-white/70 text-sm">
                  <p>Premium Plan includes:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Unlimited song recognition</li>
                    <li>Personalized recommendations</li>
                    <li>Community posting & discussions</li>
                    <li>Advanced content filtering</li>
                    <li>Ad-free experience</li>
                  </ul>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={handleUpgradeSubscription}
                    className="flex-1 glass-effect text-white/70 hover:text-white py-3 rounded-lg font-medium transition-colors"
                  >
                    Downgrade to Free
                  </button>
                  <button className="flex-1 bg-accent text-white py-3 rounded-lg font-medium hover:bg-accent/80 transition-colors">
                    Manage Billing
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Usage Stats */}
          <div className="glass-effect p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-white mb-4">Usage This Month</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-white/70">Song Recognitions</span>
                <span className="text-white">
                  {user.identifiedSongs.length} / {user.subscriptionStatus === 'premium' ? '∞' : '90'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Recommendations Generated</span>
                <span className="text-white">156</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Community Posts</span>
                <span className="text-white">8</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sign Out */}
      <div className="glass-effect p-4 rounded-lg">
        <button className="w-full flex items-center justify-center space-x-2 text-red-400 hover:text-red-300 transition-colors">
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  )
}