import React from 'react'
import { Play, Heart, Share2, ExternalLink } from 'lucide-react'

export function SongCard({ song, variant = 'basic', onPlay, onLike, onShare }) {
  const { title, artist, album, genre, isExplicit, artwork, releaseDate } = song

  const handlePlay = () => {
    if (onPlay) onPlay(song)
  }

  const handleLike = () => {
    if (onLike) onLike(song)
  }

  const handleShare = () => {
    if (onShare) onShare(song)
  }

  if (variant === 'basic') {
    return (
      <div className="glass-effect p-4 rounded-lg">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">{title?.[0] || '♪'}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-white truncate">{title}</h3>
            <p className="text-white/70 text-sm truncate">{artist}</p>
          </div>
          {isExplicit && (
            <span className="px-2 py-1 bg-red-500 text-white text-xs rounded">E</span>
          )}
        </div>
      </div>
    )
  }

  if (variant === 'detailed') {
    return (
      <div className="glass-effect p-6 rounded-xl">
        <div className="flex items-start space-x-4">
          <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-xl">{title?.[0] || '♪'}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-white text-lg mb-1">{title}</h3>
            <p className="text-white/80 mb-1">{artist}</p>
            <p className="text-white/60 text-sm mb-2">{album}</p>
            <div className="flex items-center space-x-2 text-xs">
              <span className="bg-white/20 px-2 py-1 rounded text-white">{genre}</span>
              {isExplicit && (
                <span className="bg-red-500 px-2 py-1 rounded text-white">Explicit</span>
              )}
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-between items-center">
          <div className="flex space-x-2">
            <button
              onClick={handlePlay}
              className="flex items-center space-x-2 bg-accent px-4 py-2 rounded-lg text-white hover:bg-accent/80 transition-colors"
            >
              <Play className="w-4 h-4" />
              <span>Play</span>
            </button>
            <button
              onClick={handleLike}
              className="p-2 glass-effect rounded-lg text-white hover:bg-white/20 transition-colors"
            >
              <Heart className="w-4 h-4" />
            </button>
            <button
              onClick={handleShare}
              className="p-2 glass-effect rounded-lg text-white hover:bg-white/20 transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
          <ExternalLink className="w-4 h-4 text-white/50" />
        </div>
      </div>
    )
  }

  if (variant === 'withPlayButton') {
    return (
      <div className="glass-effect p-4 rounded-lg group hover:bg-white/30 transition-all duration-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">{title?.[0] || '♪'}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-white truncate">{title}</h3>
              <p className="text-white/70 text-sm truncate">{artist}</p>
            </div>
          </div>
          <button
            onClick={handlePlay}
            className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Play className="w-5 h-5" />
          </button>
        </div>
      </div>
    )
  }

  return null
}