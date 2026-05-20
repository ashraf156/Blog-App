import { FC, useEffect, useState } from "react"
import { usePosts, useAppDispatch } from "../app/hooks"
import { getAllPosts } from "../features/posts/postsSlice"
import { PostCard } from "./PostCard"
import styles from "./Home.module.css"

export const Home: FC = () => {
  const dispatch = useAppDispatch()
  const { posts, loading, error, currentPage, totalPages } = usePosts()
  const [page, setPage] = useState(1)

  useEffect(() => {
    dispatch(getAllPosts({ page, limit: 10 }) as any)
  }, [dispatch, page])

  const handlePreviousPage = () => {
    if (page > 1) {
      setPage(page - 1)
    }
  }

  const handleNextPage = () => {
    if (page < totalPages) {
      setPage(page + 1)
    }
  }

  if (loading && posts.length === 0) {
    return <div className={styles["home-loading"]}>Loading posts...</div>
  }

  return (
    <div className={styles["home-container"]}>
      <div className={styles["home-header"]}>
        <h1>Welcome to BlogApp</h1>
        <p>Discover amazing stories from writers around the world</p>
      </div>

      {error && <div className={styles["error-message"]}>{error}</div>}

      <div className={styles["posts-grid"]}>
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
          <div className={styles["no-posts"]}>
            No posts yet. Be the first to create one!
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className={styles["pagination"]}>
          <button disabled={page === 1} onClick={handlePreviousPage}>
            ← Previous
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button disabled={page === totalPages} onClick={handleNextPage}>
            Next →
          </button>
        </div>
      )}
    </div>
  )
}
