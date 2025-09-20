import React, { useState } from 'react'
import { Heart, MessageCircle, Share2, Send } from 'lucide-react'
import { UserAvatar } from './UserAvatar'

export function CommunityPost({ post, variant = 'withComments', onLike, onComment, currentUser }) {
  const [showComments, setShowComments] = useState(false)
  const [newComment, setNewComment] = useState('')

  const handleSubmitComment = () => {
    if (newComment.trim() && onComment) {
      onComment(post.postId, newComment.trim())
      setNewComment('')
    }
  }

  const handleLike = () => {
    if (onLike) {
      onLike(post.postId)
    }
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.topic,
        text: post.content,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(`${post.topic}: ${post.content}`)
    }
  }

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays}d ago`
    
    return date.toLocaleDateString()
  }

  if (variant === 'withoutComments') {
    return (
      <div className="glass-effect p-4 rounded-lg">
        <div className="flex items-start space-x-3">
          <UserAvatar user={{ username: post.username }} variant="small" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <span className="font-semibold text-white">{post.username}</span>
              <span className="text-white/50 text-sm">{formatTimeAgo(post.createdAt)}</span>
            </div>
            <h3 className="font-medium text-white mb-2">{post.topic}</h3>
            <p className="text-white/80 text-sm">{post.content}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="glass-effect p-6 rounded-xl">
      {/* Post Header */}
      <div className="flex items-start space-x-3 mb-4">
        <UserAvatar user={{ username: post.username }} variant="medium" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <span className="font-semibold text-white">{post.username}</span>
            <span className="text-white/50 text-sm">{formatTimeAgo(post.createdAt)}</span>
          </div>
          <h3 className="font-semibold text-white mb-2">{post.topic}</h3>
          <p className="text-white/80">{post.content}</p>
        </div>
      </div>

      {/* Post Actions */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleLike}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
              post.isLiked 
                ? 'text-red-400 bg-red-400/10' 
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
            <span className="text-sm">{post.likes}</span>
          </button>
          
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center space-x-2 px-3 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm">{post.comments?.length || 0}</span>
          </button>
        </div>
        
        <button
          onClick={handleShare}
          className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="border-t border-white/10 pt-4 space-y-4">
          {/* Comment Input */}
          <div className="flex space-x-3">
            <UserAvatar user={currentUser} variant="small" />
            <div className="flex-1 flex space-x-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 p-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 text-sm"
                onKeyPress={(e) => e.key === 'Enter' && handleSubmitComment()}
              />
              <button
                onClick={handleSubmitComment}
                disabled={!newComment.trim()}
                className="p-2 bg-accent text-white rounded-lg hover:bg-accent/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Existing Comments */}
          {post.comments && post.comments.length > 0 && (
            <div className="space-y-3">
              {post.comments.map((comment) => (
                <div key={comment.id} className="flex items-start space-x-3">
                  <UserAvatar user={{ username: comment.username }} variant="small" />
                  <div className="flex-1 bg-white/5 rounded-lg p-3">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium text-white text-sm">{comment.username}</span>
                      <span className="text-white/40 text-xs">{formatTimeAgo(comment.createdAt)}</span>
                    </div>
                    <p className="text-white/80 text-sm">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}