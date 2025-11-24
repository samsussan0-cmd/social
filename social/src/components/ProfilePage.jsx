import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import PostItem from './PostItem'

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

export default function ProfilePage() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [editData, setEditData] = useState({
    full_name: '',
    date_of_birth: '',
    profile_picture: null,
  })
  const [preview, setPreview] = useState(null)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [createError, setCreateError] = useState('')
  const [postData, setPostData] = useState({
    description: '',
    image: null,
  })
  const [postPreview, setPostPreview] = useState(null)
  const [posting, setPosting] = useState(false)

  useEffect(() => {
    fetchProfile()
    fetchPosts()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await api.get('/profile/')
      setUser(response.data)
      setEditData({
        full_name: response.data.full_name,
        date_of_birth: response.data.date_of_birth || '',
        profile_picture: null,
      })
      if (response.data.profile_picture_url) {
        setPreview(response.data.profile_picture_url)
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
      if (error.response?.status === 401) {
        navigate('/login')
      }
    } finally {
      setLoading(false)
    }
  }

  const fetchPosts = async () => {
    try {
      const response = await api.get('/posts/')
      setPosts(response.data)
    } catch (error) {
      console.error('Error fetching posts:', error)
    }
  }

  const handleEditChange = (e) => {
    const { name, value } = e.target
    setEditData(prev => ({ ...prev, [name]: value }))
  }

  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, profile_picture: 'File size must be less than 5MB' }))
        return
      }
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({ ...prev, profile_picture: 'File must be an image' }))
        return
      }
      setEditData(prev => ({ ...prev, profile_picture: file }))
      const reader = new FileReader()
      reader.onloadend = () => setPreview(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const handleSaveProfile = async () => {
    setErrors({})
    if (!editData.full_name.trim()) {
      setErrors(prev => ({ ...prev, full_name: 'Full name is required' }))
      return
    }

    setSaving(true)
    try {
      const data = new FormData()
      data.append('full_name', editData.full_name)
      if (editData.date_of_birth) {
        data.append('date_of_birth', editData.date_of_birth)
      }
      if (editData.profile_picture) {
        data.append('profile_picture', editData.profile_picture)
      }

      const response = await api.patch('/profile/', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      setUser(response.data.user)
      setEditing(false)
      setEditData({
        full_name: response.data.user.full_name,
        date_of_birth: response.data.user.date_of_birth || '',
        profile_picture: null,
      })
    } catch (error) {
      console.error('Error saving profile:', error)
      setErrors({ general: 'Failed to save profile' })
    } finally {
      setSaving(false)
    }
  }

  const handlePostChange = (e) => {
    const { name, value } = e.target
    setPostData(prev => ({ ...prev, [name]: value }))
  }

  const handlePostImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setCreateError('Image size must be less than 10MB')
        return
      }
      if (!file.type.startsWith('image/')) {
        setCreateError('File must be an image')
        return
      }
      setPostData(prev => ({ ...prev, image: file }))
      const reader = new FileReader()
      reader.onloadend = () => setPostPreview(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const handleCreatePost = async (e) => {
    e.preventDefault()
    setCreateError('')
    if (!postData.description.trim()) {
      setCreateError('Post description is required')
      return
    }

    setPosting(true)
    try {
      const data = new FormData()
      data.append('description', postData.description)
      if (postData.image) {
        data.append('image', postData.image)
      }

      const response = await api.post('/posts/', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      setPosts([response.data, ...posts])
      setPostData({ description: '', image: null })
      setPostPreview(null)
    } catch (error) {
      console.error('Error creating post:', error)
      setCreateError('Failed to create post')
    } finally {
      setPosting(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  const handleDeletePost = (postId) => {
    setPosts(posts.filter(p => p.id !== postId))
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-indigo-600">Social Network</h2>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
              <div className="text-center">
                {/* Profile Picture or Avatar */}
                <div className="mb-4 flex justify-center">
                  {preview ? (
                    <img src={preview} alt="Profile" className="w-32 h-32 rounded-full object-cover border-4 border-indigo-200 shadow-md" />
                  ) : (
                    <div className={`w-32 h-32 rounded-full flex items-center justify-center text-white font-bold text-5xl ${getAvatarColor(user?.full_name)} border-4 border-indigo-200 shadow-md`}>
                      {getInitials(user?.full_name)}
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{user?.full_name}</h3>
                <p className="text-gray-600 text-sm break-all">{user?.email}</p>
                {user?.date_of_birth && (
                  <p className="text-gray-600 text-sm">DOB: {user.date_of_birth}</p>
                )}

                {!editing ? (
                  <button
                    onClick={() => setEditing(true)}
                    className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg transition"
                  >
                    Edit Profile
                  </button>
                ) : (
                  <div className="mt-4 space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        name="full_name"
                        value={editData.full_name}
                        onChange={handleEditChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                      />
                      {errors.full_name && <p className="text-red-600 text-xs mt-1">{errors.full_name}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                      <input
                        type="date"
                        name="date_of_birth"
                        value={editData.date_of_birth}
                        onChange={handleEditChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Profile Picture</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleProfilePictureChange}
                        className="w-full text-sm"
                      />
                      {errors.profile_picture && <p className="text-red-600 text-xs mt-1">{errors.profile_picture}</p>}
                    </div>

                    {errors.general && <p className="text-red-600 text-sm">{errors.general}</p>}

                    <div className="flex gap-2">
                      <button
                        onClick={handleSaveProfile}
                        disabled={saving}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-lg transition disabled:opacity-50"
                      >
                        {saving ? 'Saving...' : 'Save'}
                      </button>
                      <button
                        onClick={() => {
                          setEditing(false)
                          setErrors({})
                        }}
                        className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-medium py-2 rounded-lg transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Create a Post</h2>
              <form onSubmit={handleCreatePost} className="space-y-4">
                <textarea
                  name="description"
                  value={postData.description}
                  onChange={handlePostChange}
                  placeholder="What's on your mind?"
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none"
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image (Optional)</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePostImageChange}
                    className="w-full"
                  />
                  {postPreview && (
                    <img src={postPreview} alt="Preview" className="mt-2 w-full rounded-lg max-h-48 object-cover" />
                  )}
                </div>

                {createError && (
                  <p className="text-red-600 text-sm">{createError}</p>
                )}

                <button
                  type="submit"
                  disabled={posting}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50"
                >
                  {posting ? 'Posting...' : 'Post'}
                </button>
              </form>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Your Posts</h2>
              {posts.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-6 text-center text-gray-600">
                  No posts yet. Create your first post!
                </div>
              ) : (
                posts.map(post => (
                  <PostItem
                    key={post.id}
                    post={post}
                    currentUserId={user?.id}
                    onDelete={handleDeletePost}
                    onLikeDislike={fetchPosts}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
