import { useState } from 'react'
import api from '../api'

const getInitials = (name) => {
  return name
    ?.split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'U'
}

const getAvatarColor = (name) => {
  const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-pink-500', 'bg-indigo-500']
  const hash = (name || '').split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return colors[hash % colors.length]
}

export default function PostItem({ post, currentUserId, onDelete, onLikeDislike }) {
  const [likeCount, setLikeCount] = useState(post.likes_count)
  const [dislikeCount, setDislikeCount] = useState(post.dislikes_count)
  const [userLiked, setUserLiked] = useState(post.user_liked)
  const [userDisliked, setUserDisliked] = useState(post.user_disliked)
  const [deleting, setDeleting] = useState(false)

  const handleLike = async () => {
    try {
      await api.post(`/posts/${post.id}/like/`)
      if (userLiked) {
        setLikeCount(likeCount - 1)
      } else {
        setLikeCount(likeCount + 1)
        if (userDisliked) {
          setDislikeCount(dislikeCount - 1)
          setUserDisliked(false)
        }
      }
      setUserLiked(!userLiked)
      onLikeDislike()
    } catch (error) {
      console.error('Error liking post:', error)
    }
  }

  const handleDislike = async () => {
    try {
      await api.post(`/posts/${post.id}/dislike/`)
      if (userDisliked) {
        setDislikeCount(dislikeCount - 1)
      } else {
        setDislikeCount(dislikeCount + 1)
        if (userLiked) {
          setLikeCount(likeCount - 1)
          setUserLiked(false)
        }
      }
      setUserDisliked(!userDisliked)
      onLikeDislike()
    } catch (error) {
      console.error('Error disliking post:', error)
    }
  }

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this post?')) {
      setDeleting(true)
      try {
        await api.delete(`/posts/${post.id}/`)
        onDelete(post.id)
      } catch (error) {
        console.error('Error deleting post:', error)
        alert('Failed to delete post')
      } finally {
        setDeleting(false)
      }
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  return (
    <div className="bg-white rounded-lg shadow-md mb-4 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        {/* Header with profile picture and user info */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3 flex-1">
            {/* Profile Picture or Avatar */}
            {post.owner_profile_picture_url ? (
              <img
                src={post.owner_profile_picture_url}
                alt={post.owner_name}
                className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
              />
            ) : (
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${getAvatarColor(post.owner_name)}`}>
                {getInitials(post.owner_name)}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 truncate">{post.owner_name}</p>
              <p className="text-xs text-gray-500">{formatDate(post.created_at)}</p>
            </div>
          </div>

          {/* Delete button */}
          {post.owner === currentUserId && (
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="text-red-600 hover:text-red-800 font-medium text-sm disabled:opacity-50 ml-2 flex-shrink-0"
            >
              {deleting ? 'Deleting...' : '✕'}
            </button>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-800 mb-4 leading-relaxed">{post.description}</p>

        {/* Post Image */}
        {post.image_url && (
          <img
            src={post.image_url}
            alt="Post"
            className="w-full rounded-lg mb-4 max-h-96 object-cover bg-gray-100"
          />
        )}

        {/* Likes and Dislikes */}
        <div className="flex gap-4 pt-4 border-t border-gray-200">
          <button
            onClick={handleLike}
            className={`flex items-center gap-2 font-medium transition px-3 py-2 rounded-lg ${
              userLiked
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
            }`}
          >
            👍 <span className="text-sm">{likeCount}</span>
          </button>
          <button
            onClick={handleDislike}
            className={`flex items-center gap-2 font-medium transition px-3 py-2 rounded-lg ${
              userDisliked
                ? 'text-red-600 bg-red-50'
                : 'text-gray-600 hover:text-red-600 hover:bg-red-50'
            }`}
          >
            👎 <span className="text-sm">{dislikeCount}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
