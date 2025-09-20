import React, { useState, useEffect } from 'react'
import { Filter, RefreshCw, Heart, Shuffle } from 'lucide-react'
import { SongCard } from './SongCard'
import { RecommendationCarousel } from './RecommendationCarousel'
import { FilterToggle } from './FilterToggle'
import { useUser } from '../context/UserContext'
import { mockSongs, generateRecommendations } from '../data/mockData'

export function Recommendations() {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const { user, userPreferences, updateExplicitContentFilter } = useUser()

  const refreshRecommendations = async () => {
    setLoading(true)
    // Simulate API call delay
    setTimeout(() => {
      const newRecommendations = generateRecommendations(user)
      setRecommendations(newRecommendations)
      setLoading(false)
    }, 1000)
  }

  useEffect(() => {
    refreshRecommendations()
  }, [user.preferredGenres, user.explicitContentFilterLevel])

  const handleFilterChange = (filterType, value) => {
    if (filterType === 'explicitContent') {
      updateExplicitContentFilter(value)
    }
  }

  const filteredRecommendations = recommendations.filter(song => {
    if (user.explicitContentFilterLevel === 'strict' && song.isExplicit) {
      return false
    }
    if (user.explicitContentFilterLevel === 'moderate' && song.isExplicit) {
      // Show explicit content but with warnings
      return true
    }
    return true
  })

  const handlePlaySong = (song) => {
    console.log('Playing recommendation:', song.title)
  }

  const handleLikeSong = (song) => {
    console.log('Liked recommendation:', song.title)
  }

  const groupedRecommendations = {
    'Based on your taste': filteredRecommendations.slice(0, 5),
    'Trending now': filteredRecommendations.slice(5, 10),
    'New releases': filteredRecommendations.slice(10, 15)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Discover Music</h2>
          <p className="text-white/70">Personalized just for you</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-3 rounded-lg transition-colors ${
              showFilters ? 'bg-accent text-white' : 'glass-effect text-white/70'
            }`}
          >
            <Filter className="w-5 h-5" />
          </button>
          <button
            onClick={refreshRecommendations}
            disabled={loading}
            className="p-3 glass-effect text-white/70 hover:text-white rounded-lg transition-colors"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="glass-effect p-4 rounded-lg space-y-4">
          <h3 className="font-semibold text-white">Content Filters</h3>
          <div className="space-y-3">
            <FilterToggle
              label="Explicit Content"
              variant="level"
              value={user.explicitContentFilterLevel}
              options={[
                { value: 'off', label: 'Show All' },
                { value: 'moderate', label: 'Show with Warning' },
                { value: 'strict', label: 'Hide Explicit' }
              ]}
              onChange={(value) => handleFilterChange('explicitContent', value)}
            />
          </div>
        </div>
      )}

      {/* Subscription Notice for Free Users */}
      {user.subscriptionStatus === 'free' && (
        <div className="glass-effect p-4 rounded-lg border border-accent/30">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-white">Limited Recommendations</h3>
              <p className="text-white/70 text-sm">Upgrade for unlimited personalized music discovery</p>
            </div>
            <button className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/80 transition-colors">
              Upgrade
            </button>
          </div>
        </div>
      )}

      {/* Recommendation Sections */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="text-center">
            <Shuffle className="w-8 h-8 text-white/50 animate-spin mx-auto mb-2" />
            <p className="text-white/70">Finding your next favorite song...</p>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(groupedRecommendations).map(([title, songs]) => (
            <div key={title}>
              <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
              <RecommendationCarousel
                songs={songs}
                variant="horizontal"
                onPlay={handlePlaySong}
                onLike={handleLikeSong}
              />
            </div>
          ))}
        </div>
      )}

      {/* Genre Preferences */}
      <div className="glass-effect p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-white mb-4">Your Music Taste</h3>
        <div className="flex flex-wrap gap-2">
          {user.preferredGenres.map((genre) => (
            <span
              key={genre}
              className="bg-accent/20 text-white px-3 py-1 rounded-full text-sm border border-accent/30"
            >
              {genre}
            </span>
          ))}
        </div>
        <button className="mt-4 text-accent hover:text-accent/80 transition-colors text-sm font-medium">
          Update preferences
        </button>
      </div>

      {/* Call to Action for Premium Features */}
      {user.subscriptionStatus === 'free' && (
        <div className="glass-effect p-6 rounded-xl text-center">
          <Heart className="w-12 h-12 text-accent mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Love what you're hearing?</h3>
          <p className="text-white/70 mb-4">
            Get unlimited recommendations, advanced filters, and ad-free experience with Premium.
          </p>
          <button className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent/80 transition-colors">
            Try Premium Free for 7 Days
          </button>
        </div>
      )}
    </div>
  )
}