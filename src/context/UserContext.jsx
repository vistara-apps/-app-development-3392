import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    userId: 'user-123',
    username: 'MusicLover',
    email: 'user@example.com',
    preferredGenres: ['Pop', 'Rock', 'Electronic'],
    explicitContentFilterLevel: 'moderate', // 'off', 'moderate', 'strict'
    listeningHistory: [],
    subscriptionStatus: 'free', // 'free', 'premium'
    identifiedSongs: [],
    followedArtists: []
  })

  const [userPreferences, setUserPreferences] = useState({
    showExplicitContent: true,
    recommendationCount: 10,
    autoPlay: false
  })

  const addToListeningHistory = (song) => {
    setUser(prev => ({
      ...prev,
      listeningHistory: [song, ...prev.listeningHistory.slice(0, 49)] // Keep last 50
    }))
  }

  const addIdentifiedSong = (song) => {
    setUser(prev => ({
      ...prev,
      identifiedSongs: [song, ...prev.identifiedSongs]
    }))
    addToListeningHistory(song)
  }

  const updateExplicitContentFilter = (level) => {
    setUser(prev => ({
      ...prev,
      explicitContentFilterLevel: level
    }))
  }

  const updatePreferredGenres = (genres) => {
    setUser(prev => ({
      ...prev,
      preferredGenres: genres
    }))
  }

  const value = {
    user,
    userPreferences,
    setUserPreferences,
    addToListeningHistory,
    addIdentifiedSong,
    updateExplicitContentFilter,
    updatePreferredGenres,
    setUser
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}