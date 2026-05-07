import { FC, useEffect, useState } from "react"
import { useAppDispatch, useAuth } from "../app/hooks"
import { getProfile } from "../features/auth/authSlice"
import { userAPI } from "../services/userService"
import "./Profile.module.css"

interface ProfileProps {
  userId: string
}

export const Profile: FC<ProfileProps> = ({ userId }) => {
  const dispatch = useAppDispatch()
  const { user: currentUser, user: authUser } = useAuth()
  const [userProfile, setUserProfile] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [isFollowing, setIsFollowing] = useState(false)
  const [userPosts, setUserPosts] = useState<any[]>([])

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true)
      try {
        const response = await userAPI.getProfile(userId)
        setUserProfile(response.data.user)

        if (authUser && response.data.user.followers) {
          setIsFollowing(response.data.user.followers.includes(authUser._id))
        }

        // Fetch user posts
        // This would need a dedicated service method
      } catch (error) {
        console.error("Failed to fetch profile", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [userId, authUser])

  if (loading) {
    return <div className="profile-loading">Loading profile...</div>
  }

  if (!userProfile) {
    return <div className="profile-error">User not found</div>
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
                {userProfile.posts?.length || 0}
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
              onClick={() => {
                // Handle follow/unfollow
                setIsFollowing(!isFollowing)
              }}
            >
              {isFollowing ? "Following" : "Follow"}
            </button>
          )}
        </div>
      </div>

      <section className="profile-posts">
        <h2>Posts by {userProfile.username}</h2>
        {userPosts.length > 0 ? (
          <div className="posts-list">
            {userPosts.map((post: any) => (
              <div key={post._id} className="post-item">
                <h3>{post.title}</h3>
                <p>{post.content.substring(0, 100)}...</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-posts">No posts yet</p>
        )}
      </section>
    </div>
  )
}
