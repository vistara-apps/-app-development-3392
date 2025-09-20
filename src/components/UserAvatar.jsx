import React from 'react'
import { User } from 'lucide-react'

export function UserAvatar({ user, variant = 'medium', withStatus = false }) {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-10 h-10',
    large: 'w-16 h-16'
  }

  const iconSizes = {
    small: 'w-4 h-4',
    medium: 'w-5 h-5',
    large: 'w-8 h-8'
  }

  const getInitials = (username) => {
    return username ? username.slice(0, 2).toUpperCase() : 'U'
  }

  return (
    <div className="relative">
      <div className={`
        ${sizeClasses[variant]} 
        bg-gradient-to-br from-accent to-primary 
        rounded-full 
        flex items-center justify-center 
        text-white font-semibold
        ${variant === 'large' ? 'text-lg' : 'text-sm'}
      `}>
        {user?.avatar ? (
          <img 
            src={user.avatar} 
            alt={user.username} 
            className="w-full h-full rounded-full object-cover"
          />
        ) : user?.username ? (
          <span>{getInitials(user.username)}</span>
        ) : (
          <User className={iconSizes[variant]} />
        )}
      </div>
      
      {withStatus && (
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
      )}
    </div>
  )
}