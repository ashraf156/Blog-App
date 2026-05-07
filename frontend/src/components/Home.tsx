import { FC, useEffect } from "react"
import { usePosts, useAppDispatch } from "../app/hooks"
import { getAllPosts } from "../features/posts/postsSlice"
import { PostCard } from "./PostCard"
import "./Home.module.css"

export const Home: FC = () => {
  const dispatch = useAppDispatch()
  const { posts, loading, error, currentPage, totalPages } = usePosts()

  useEffect(() => {
    dispatch(getAllPosts({ page: currentPage, limit: 10 }) as any)
  }, [dispatch, currentPage])

  if (loading && posts.length === 0) {
    return <div className="home-loading">Loading posts...</div>
  }

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Welcome to BlogApp</h1>
        <p>Discover amazing stories from writers around the world</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="posts-grid">
        {posts.length > 0 ? (
          posts.map(post => (
            <PostCard
              key={post._id}
              post={post}
              onClick={() => {
                window.location.href = `/post/${post._id}`
              }}
            />
          ))
        ) : (
          <div className="no-posts">
            No posts yet. Be the first to create one!
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button disabled={currentPage === 1}>← Previous</button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button disabled={currentPage === totalPages}>Next →</button>
        </div>
      )}
    </div>
  )
}
