import React from 'react'
import { SongCard } from './SongCard'

export function RecommendationCarousel({ songs, variant = 'horizontal', onPlay, onLike }) {
  if (variant === 'vertical') {
    return (
      <div className="space-y-3">
        {songs.map((song) => (
          <SongCard
            key={song.songId}
            song={song}
            variant="withPlayButton"
            onPlay={onPlay}
            onLike={onLike}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex space-x-4 min-w-max">
        {songs.map((song) => (
          <div key={song.songId} className="w-64 flex-shrink-0">
            <SongCard
              song={song}
              variant="detailed"
              onPlay={onPlay}
              onLike={onLike}
            />
          </div>
        ))}
      </div>
    </div>
  )
}