import React, { useState, useRef } from 'react'
import { Mic, MicOff, Volume2, Loader2 } from 'lucide-react'
import { SongCard } from './SongCard'
import { useUser } from '../context/UserContext'
import { mockSongs } from '../data/mockData'

export function SongRecognition() {
  const [isListening, setIsListening] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [recognizedSong, setRecognizedSong] = useState(null)
  const [error, setError] = useState(null)
  const { addIdentifiedSong, user } = useUser()
  const timeoutRef = useRef()

  const startListening = async () => {
    setError(null)
    setRecognizedSong(null)
    setIsListening(true)

    try {
      // Simulate microphone access request
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      
      // Stop the stream immediately (we're just simulating)
      stream.getTracks().forEach(track => track.stop())

      // Simulate processing time
      setIsProcessing(true)
      
      timeoutRef.current = setTimeout(() => {
        // Simulate song recognition with random song from mock data
        const randomSong = mockSongs[Math.floor(Math.random() * mockSongs.length)]
        setRecognizedSong(randomSong)
        addIdentifiedSong(randomSong)
        setIsListening(false)
        setIsProcessing(false)
      }, 3000)

    } catch (err) {
      setError('Microphone access denied. Please allow microphone access to use song recognition.')
      setIsListening(false)
      setIsProcessing(false)
    }
  }

  const stopListening = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setIsListening(false)
    setIsProcessing(false)
  }

  const handlePlaySong = (song) => {
    // Simulate playing song
    console.log('Playing song:', song.title)
  }

  const handleLikeSong = (song) => {
    console.log('Liked song:', song.title)
  }

  const handleShareSong = (song) => {
    if (navigator.share) {
      navigator.share({
        title: song.title,
        text: `Check out "${song.title}" by ${song.artist}`,
        url: window.location.href
      })
    } else {
      // Fallback for browsers without Web Share API
      navigator.clipboard.writeText(`Check out "${song.title}" by ${song.artist}`)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Discover What's Playing</h2>
        <p className="text-white/70">Tap the button and let us identify the music around you</p>
      </div>

      {/* Recognition Button */}
      <div className="flex justify-center">
        <div className="relative">
          <button
            onClick={isListening ? stopListening : startListening}
            disabled={isProcessing}
            className={`
              w-32 h-32 rounded-full flex items-center justify-center text-white transition-all duration-300 shadow-modal
              ${isListening 
                ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                : 'bg-accent hover:bg-accent/80'
              }
              ${isProcessing ? 'cursor-not-allowed opacity-75' : 'hover:scale-105'}
            `}
          >
            {isProcessing ? (
              <Loader2 className="w-12 h-12 animate-spin" />
            ) : isListening ? (
              <MicOff className="w-12 h-12" />
            ) : (
              <Mic className="w-12 h-12" />
            )}
          </button>
          
          {/* Listening waves animation */}
          {isListening && !isProcessing && (
            <div className="absolute inset-0 rounded-full">
              <div className="absolute inset-0 bg-accent/30 rounded-full animate-ping"></div>
              <div className="absolute inset-2 bg-accent/20 rounded-full animate-ping animation-delay-200"></div>
              <div className="absolute inset-4 bg-accent/10 rounded-full animate-ping animation-delay-400"></div>
            </div>
          )}
        </div>
      </div>

      {/* Status Messages */}
      <div className="text-center min-h-[2rem]">
        {isListening && !isProcessing && (
          <p className="text-white font-medium flex items-center justify-center">
            <Volume2 className="w-5 h-5 mr-2" />
            Listening for music...
          </p>
        )}
        {isProcessing && (
          <p className="text-white font-medium">
            Processing audio...
          </p>
        )}
        {error && (
          <p className="text-red-300 font-medium">
            {error}
          </p>
        )}
      </div>

      {/* Recognized Song */}
      {recognizedSong && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white text-center">Song Identified!</h3>
          <SongCard
            song={recognizedSong}
            variant="detailed"
            onPlay={handlePlaySong}
            onLike={handleLikeSong}
            onShare={handleShareSong}
          />
        </div>
      )}

      {/* Recent Identifications */}
      {user.identifiedSongs.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Recently Identified</h3>
          <div className="space-y-3">
            {user.identifiedSongs.slice(0, 5).map((song, index) => (
              <SongCard
                key={`${song.songId}-${index}`}
                song={song}
                variant="withPlayButton"
                onPlay={handlePlaySong}
              />
            ))}
          </div>
        </div>
      )}

      {/* Subscription Prompt for Free Users */}
      {user.subscriptionStatus === 'free' && user.identifiedSongs.length >= 3 && (
        <div className="glass-effect p-6 rounded-xl border border-accent/30">
          <h3 className="text-lg font-semibold text-white mb-2">Unlock Unlimited Recognition</h3>
          <p className="text-white/70 mb-4">
            You've used your free recognitions for today. Upgrade to Premium for unlimited song recognition and personalized recommendations.
          </p>
          <button className="w-full bg-accent text-white py-3 rounded-lg font-semibold hover:bg-accent/80 transition-colors">
            Upgrade to Premium - $4.99/month
          </button>
        </div>
      )}
    </div>
  )
}