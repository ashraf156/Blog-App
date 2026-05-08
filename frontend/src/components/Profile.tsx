import { FC, useEffect, useState } from "react"
import { useAppDispatch, useAuth } from "../app/hooks"
import { getProfile } from "../features/auth/authSlice"
import { userAPI } from "../services/userService"
import { postAPI } from "../services/postService"
import { PostCard } from "./PostCard"
import "./Profile.module.css"

interface ProfileProps {
  userId: string
}

export const Profile: FC<ProfileProps> = ({ userId }) => {
  const dispatch = useAppDispatch()
  const { user: authUser } = useAuth()
  const [userProfile, setUserProfile] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [isFollowing, setIsFollowing] = useState(false)
  const [userPosts, setUserPosts] = useState<any[]>([])
  const [postsLoading, setPostsLoading] = useState(false)
  const [error, setError] = useState("")
  const [followLoading, setFollowLoading] = useState(false)

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true)
      setError("")
      try {
        const response = await userAPI.getProfile(userId)
        setUserProfile(response.data.user)

        if (authUser && response.data.user.followers) {
          setIsFollowing(response.data.user.followers.includes(authUser._id))
        }

        // Fetch user posts
        setPostsLoading(true)
        try {
          const postsResponse = await postAPI.getUserPosts(userId, 1, 10)
          setUserPosts(postsResponse.data.posts || [])
        } catch (postError) {
          console.error("Failed to fetch user posts", postError)
          setUserPosts([])
        } finally {
          setPostsLoading(false)
        }
      } catch (error: any) {
        console.error("Failed to fetch profile", error)
        setError(error.response?.data?.msg || "Failed to load profile")
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [userId, authUser])

  const handleFollowToggle = async () => {
    if (!authUser) {
      window.location.href = "/login"
      return
    }

    setFollowLoading(true)
    try {
      if (isFollowing) {
        await userAPI.unfollowUser(userId)
        setIsFollowing(false)
      } else {
        await userAPI.followUser(userId)
        setIsFollowing(true)
      }

      // Refresh profile to update follower counts
      const response = await userAPI.getProfile(userId)
      setUserProfile(response.data.user)
    } catch (error: any) {
      setError(error.response?.data?.msg || "Failed to update follow status")
    } finally {
      setFollowLoading(false)
    }
  }

  if (loading) {
    return <div className="profile-loading">Loading profile...</div>
  }

  if (!userProfile) {
    return <div className="profile-error">{error || "User not found"}</div>
  }

  const isOwnProfile = authUser?._id === userId

  return (
    <div className="profile-container">
      <div className="profile-header">
        <img
          src={userProfile.avatar || "https://via.placeholder.com/150"}
          alt={userProfile.username}
          className="profile-avatar"
        />

        <div className="profile-info">
          <h1>{userProfile.username}</h1>
          {userProfile.bio && <p className="profile-bio">{userProfile.bio}</p>}

          <div className="profile-stats">
            <div className="stat">
              <span className="stat-number">
                {userProfile.posts?.length || userPosts.length || 0}
              </span>
              <span className="stat-label">Posts</span>
            </div>
            <div className="stat">
              <span className="stat-number">
                {userProfile.followers?.length || 0}
              </span>
              <span className="stat-label">Followers</span>
            </div>
            <div className="stat">
              <span className="stat-number">
                {userProfile.following?.length || 0}
              </span>
              <span className="stat-label">Following</span>
            </div>
          </div>

          {!isOwnProfile && authUser && (
            <button
              className={`follow-btn ${isFollowing ? "following" : ""}`}
              onClick={handleFollowToggle}
              disabled={followLoading}
            >
              {followLoading ? "..." : isFollowing ? "Following" : "Follow"}
            </button>
          )}

          {isOwnProfile && (
            <a href="/create-post" className="create-post-link">
              Write a Post
            </a>
          )}
        </div>
      </div>

      <section className="profile-posts">
        <h2>Posts by {userProfile.username}</h2>
        {error && <div className="error-message">{error}</div>}

        {postsLoading ? (
          <p>Loading posts...</p>
        ) : userPosts.length > 0 ? (
          <div className="posts-grid">
            {userPosts.map((post: any) => (
              <PostCard
                key={post._id}
                post={post}
                onClick={() => {
                  window.location.href = `/post/${post._id}`
                }}
              />
            ))}
          </div>
        ) : (
          <p className="no-posts">No posts yet</p>
        )}
      </section>
    </div>
  )
}
