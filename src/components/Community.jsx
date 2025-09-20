import React, { useState, useEffect } from 'react'
import { Plus, MessageCircle, Heart, Share2, TrendingUp } from 'lucide-react'
import { CommunityPost } from './CommunityPost'
import { SearchInput } from './SearchInput'
import { useUser } from '../context/UserContext'
import { mockDiscussions, createDiscussion } from '../data/mockData'

export function Community() {
  const [discussions, setDiscussions] = useState([])
  const [activeFilter, setActiveFilter] = useState('trending')
  const [searchQuery, setSearchQuery] = useState('')
  const [showCreatePost, setShowCreatePost] = useState(false)
  const [newPostContent, setNewPostContent] = useState('')
  const [newPostTopic, setNewPostTopic] = useState('')
  const { user } = useUser()

  useEffect(() => {
    setDiscussions(mockDiscussions)
  }, [])

  const filteredDiscussions = discussions
    .filter(discussion => {
      if (searchQuery) {
        return discussion.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
               discussion.content.toLowerCase().includes(searchQuery.toLowerCase())
      }
      return true
    })
    .sort((a, b) => {
      if (activeFilter === 'trending') {
        return b.likes - a.likes
      }
      return new Date(b.createdAt) - new Date(a.createdAt)
    })

  const handleCreatePost = () => {
    if (newPostTopic.trim() && newPostContent.trim()) {
      const newPost = createDiscussion(user.userId, newPostTopic, newPostContent)
      setDiscussions([newPost, ...discussions])
      setNewPostTopic('')
      setNewPostContent('')
      setShowCreatePost(false)
    }
  }

  const handleLikePost = (postId) => {
    setDiscussions(discussions.map(post => 
      post.postId === postId 
        ? { ...post, likes: post.likes + 1, isLiked: !post.isLiked }
        : post
    ))
  }

  const handleCommentPost = (postId, comment) => {
    setDiscussions(discussions.map(post => 
      post.postId === postId 
        ? { 
            ...post, 
            comments: [...post.comments, {
              id: Date.now().toString(),
              userId: user.userId,
              username: user.username,
              content: comment,
              createdAt: new Date().toISOString()
            }]
          }
        : post
    ))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Music Community</h2>
          <p className="text-white/70">Connect with fellow music lovers</p>
        </div>
        <button
          onClick={() => setShowCreatePost(true)}
          className="bg-accent text-white p-3 rounded-full hover:bg-accent/80 transition-colors shadow-card"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search discussions..."
          variant="withClearButton"
        />
        
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveFilter('trending')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              activeFilter === 'trending'
                ? 'bg-accent text-white'
                : 'glass-effect text-white/70 hover:text-white'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Trending</span>
          </button>
          <button
            onClick={() => setActiveFilter('recent')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              activeFilter === 'recent'
                ? 'bg-accent text-white'
                : 'glass-effect text-white/70 hover:text-white'
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            <span>Recent</span>
          </button>
        </div>
      </div>

      {/* Create Post Modal */}
      {showCreatePost && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="glass-effect p-6 rounded-xl w-full max-w-md">
            <h3 className="text-lg font-semibold text-white mb-4">Create Discussion</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Discussion topic..."
                value={newPostTopic}
                onChange={(e) => setNewPostTopic(e.target.value)}
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50"
              />
              <textarea
                placeholder="Share your thoughts..."
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                rows={4}
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 resize-none"
              />
              <div className="flex space-x-3">
                <button
                  onClick={handleCreatePost}
                  disabled={!newPostTopic.trim() || !newPostContent.trim()}
                  className="flex-1 bg-accent text-white py-3 rounded-lg font-semibold hover:bg-accent/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Post
                </button>
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="px-6 py-3 glass-effect text-white/70 hover:text-white rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Premium Notice for Free Users */}
      {user.subscriptionStatus === 'free' && (
        <div className="glass-effect p-4 rounded-lg border border-accent/30">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-white">Join the Conversation</h3>
              <p className="text-white/70 text-sm">Upgrade to Premium to create posts and join discussions</p>
            </div>
            <button className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/80 transition-colors">
              Upgrade
            </button>
          </div>
        </div>
      )}

      {/* Discussions */}
      <div className="space-y-4">
        {filteredDiscussions.length > 0 ? (
          filteredDiscussions.map((discussion) => (
            <CommunityPost
              key={discussion.postId}
              post={discussion}
              variant="withComments"
              onLike={handleLikePost}
              onComment={handleCommentPost}
              currentUser={user}
            />
          ))
        ) : (
          <div className="text-center py-12">
            <MessageCircle className="w-12 h-12 text-white/30 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white/70 mb-2">No discussions found</h3>
            <p className="text-white/50">
              {searchQuery ? 'Try a different search term' : 'Be the first to start a discussion!'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}