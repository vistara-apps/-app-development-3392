// Mock data for the MelodyMatch app

export const mockSongs = [
  {
    songId: '1',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    releaseDate: '2019-11-29',
    genre: 'Pop',
    isExplicit: false,
    popularity: 95
  },
  {
    songId: '2',
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    album: '÷ (Divide)',
    releaseDate: '2017-01-06',
    genre: 'Pop',
    isExplicit: false,
    popularity: 92
  },
  {
    songId: '3',
    title: 'Bad Guy',
    artist: 'Billie Eilish',
    album: 'When We All Fall Asleep, Where Do We Go?',
    releaseDate: '2019-03-29',
    genre: 'Alternative',
    isExplicit: true,
    popularity: 89
  },
  {
    songId: '4',
    title: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    releaseDate: '2020-03-27',
    genre: 'Pop',
    isExplicit: false,
    popularity: 88
  },
  {
    songId: '5',
    title: 'Watermelon Sugar',
    artist: 'Harry Styles',
    album: 'Fine Line',
    releaseDate: '2020-05-15',
    genre: 'Pop',
    isExplicit: false,
    popularity: 87
  },
  {
    songId: '6',
    title: 'Good 4 U',
    artist: 'Olivia Rodrigo',
    album: 'SOUR',
    releaseDate: '2021-05-14',
    genre: 'Pop',
    isExplicit: true,
    popularity: 90
  },
  {
    songId: '7',
    title: 'Stay',
    artist: 'The Kid LAROI & Justin Bieber',
    album: 'Stay',
    releaseDate: '2021-07-09',
    genre: 'Pop',
    isExplicit: false,
    popularity: 86
  },
  {
    songId: '8',
    title: 'Heat Waves',
    artist: 'Glass Animals',
    album: 'Dreamland',
    releaseDate: '2020-06-29',
    genre: 'Alternative',
    isExplicit: false,
    popularity: 85
  },
  {
    songId: '9',
    title: 'As It Was',
    artist: 'Harry Styles',
    album: "Harry's House",
    releaseDate: '2022-04-01',
    genre: 'Pop',
    isExplicit: false,
    popularity: 94
  },
  {
    songId: '10',
    title: 'Anti-Hero',
    artist: 'Taylor Swift',
    album: 'Midnights',
    releaseDate: '2022-10-21',
    genre: 'Pop',
    isExplicit: true,
    popularity: 93
  },
  {
    songId: '11',
    title: 'Flowers',
    artist: 'Miley Cyrus',
    album: 'Endless Summer Vacation',
    releaseDate: '2023-01-13',
    genre: 'Pop',
    isExplicit: false,
    popularity: 91
  },
  {
    songId: '12',
    title: 'Unholy',
    artist: 'Sam Smith ft. Kim Petras',
    album: 'Gloria',
    releaseDate: '2022-09-22',
    genre: 'Pop',
    isExplicit: true,
    popularity: 84
  },
  {
    songId: '13',
    title: 'Sunflower',
    artist: 'Post Malone & Swae Lee',
    album: 'Spider-Man: Into the Spider-Verse',
    releaseDate: '2018-10-18',
    genre: 'Hip Hop',
    isExplicit: false,
    popularity: 88
  },
  {
    songId: '14',
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    album: 'A Night at the Opera',
    releaseDate: '1975-10-31',
    genre: 'Rock',
    isExplicit: false,
    popularity: 96
  },
  {
    songId: '15',
    title: 'Sweet Child O\' Mine',
    artist: 'Guns N\' Roses',
    album: 'Appetite for Destruction',
    releaseDate: '1987-06-21',
    genre: 'Rock',
    isExplicit: false,
    popularity: 90
  }
]

export const mockDiscussions = [
  {
    postId: '1',
    userId: 'user-456',
    username: 'RockFan2024',
    topic: 'Best guitar solos of all time',
    content: 'Just listened to "Comfortably Numb" again and that David Gilmour solo still gives me chills. What are your top 3 guitar solos?',
    createdAt: '2024-01-15T10:30:00Z',
    likes: 24,
    isLiked: false,
    comments: [
      {
        id: '1',
        userId: 'user-789',
        username: 'GuitarGuru',
        content: 'Gilmour is incredible! I\'d also add "Eruption" by Van Halen and "Stairway to Heaven" by Led Zeppelin.',
        createdAt: '2024-01-15T11:00:00Z'
      },
      {
        id: '2',
        userId: 'user-101',
        username: 'MusicMaven',
        content: 'Don\'t sleep on Prince\'s "While My Guitar Gently Weeps" solo at the Rock and Roll Hall of Fame!',
        createdAt: '2024-01-15T11:30:00Z'
      }
    ]
  },
  {
    postId: '2',
    userId: 'user-789',
    username: 'PopPrincess',
    topic: 'Taylor Swift\'s songwriting evolution',
    content: 'From country to pop to indie folk and back to pop... Her ability to reinvent herself while maintaining authenticity is incredible. Thoughts on Midnights?',
    createdAt: '2024-01-14T15:45:00Z',
    likes: 32,
    isLiked: true,
    comments: [
      {
        id: '3',
        userId: 'user-234',
        username: 'SwiftieForever',
        content: 'Midnights is pure poetry! The way she captures those late-night thoughts and anxieties is so relatable.',
        createdAt: '2024-01-14T16:00:00Z'
      }
    ]
  },
  {
    postId: '3',
    userId: 'user-345',
    username: 'HipHopHead',
    topic: 'Underrated hip-hop albums from 2023',
    content: 'Everyone talks about the big releases, but what are some hidden gems from this year? I\'ve been loving some underground artists that deserve more recognition.',
    createdAt: '2024-01-13T20:15:00Z',
    likes: 18,
    isLiked: false,
    comments: []
  },
  {
    postId: '4',
    userId: 'user-567',
    username: 'ElectroVibes',
    topic: 'EDM festivals vs club experiences',
    content: 'There\'s something magical about experiencing electronic music in different settings. Festival energy hits different, but intimate club sets have their own vibe. Which do you prefer?',
    createdAt: '2024-01-12T18:30:00Z',
    likes: 15,
    isLiked: false,
    comments: [
      {
        id: '4',
        userId: 'user-678',
        username: 'RaveReviewer',
        content: 'Festivals for the energy and discovering new artists, clubs for those deep, uninterrupted sets. Both have their place!',
        createdAt: '2024-01-12T19:00:00Z'
      }
    ]
  },
  {
    postId: '5',
    userId: 'user-890',
    username: 'JazzEnthusiast',
    topic: 'Modern jazz artists carrying the torch',
    content: 'Jazz isn\'t dead! Artists like Kamasi Washington, Robert Glasper, and Esperanza Spalding are pushing the genre forward. Who else should I check out?',
    createdAt: '2024-01-11T14:20:00Z',
    likes: 12,
    isLiked: false,
    comments: [
      {
        id: '5',
        userId: 'user-012',
        username: 'SmoothOperator',
        content: 'Check out Yussef Dayes and Alfa Mist if you haven\'t already. UK jazz scene is incredible right now.',
        createdAt: '2024-01-11T15:00:00Z'
      }
    ]
  }
]

export function generateRecommendations(user) {
  // Simple recommendation algorithm based on user preferences
  const { preferredGenres, listeningHistory, explicitContentFilterLevel } = user
  
  let recommendations = mockSongs.filter(song => {
    // Filter by preferred genres
    if (preferredGenres.length > 0 && !preferredGenres.includes(song.genre)) {
      return false
    }
    
    // Filter by explicit content settings
    if (explicitContentFilterLevel === 'strict' && song.isExplicit) {
      return false
    }
    
    // Don't recommend recently listened songs
    const recentlyPlayed = listeningHistory.slice(0, 10).map(s => s.songId)
    if (recentlyPlayed.includes(song.songId)) {
      return false
    }
    
    return true
  })
  
  // Sort by popularity and add some randomness
  recommendations = recommendations
    .sort((a, b) => b.popularity - a.popularity)
    .sort(() => Math.random() - 0.5)
    .slice(0, 15)
  
  return recommendations
}

export function createDiscussion(userId, topic, content) {
  return {
    postId: `post-${Date.now()}`,
    userId,
    username: 'MusicLover', // In a real app, this would come from user data
    topic,
    content,
    createdAt: new Date().toISOString(),
    likes: 0,
    isLiked: false,
    comments: []
  }
}

// Mock music recognition API response
export function mockRecognizeAudio() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const randomSong = mockSongs[Math.floor(Math.random() * mockSongs.length)]
      resolve(randomSong)
    }, 2000) // Simulate 2 second processing time
  })
}