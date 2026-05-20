import { FC } from "react"
import { Post } from "../services/postService"
import styles from "./PostCard.module.css"

interface PostCardProps {
  post: Post
  onClick?: () => void
}

export const PostCard: FC<PostCardProps> = ({ post, onClick }) => {
  return (
    <article className={styles["post-card"]} onClick={onClick}>
      {post.image && (
        <img src={post.image} alt={post.title} className={styles["post-image"]} />
      )}

      <div className={styles["post-content"]}>
        <div className={styles["post-meta"]}>
          <span className={styles["author"]}>
            <img
              src={post.author.avatar || "https://via.placeholder.com/40"}
              alt={post.author.username}
              className={styles["author-avatar"]}
            />
            {post.author.username}
          </span>
          <span className={styles["category"]}>{post.category}</span>
        </div>

        <h2 className={styles["post-title"]}>{post.title}</h2>

        <p className={styles["post-excerpt"]}>{post.content.substring(0, 150)}...</p>

        {/* Stats: Like / Dislike / Comment */}
        <div className={styles["post-stats"]}>
          <button
            className={`${styles["stat-btn"]} ${styles["like-btn"]}`}
            onClick={e => e.stopPropagation()}
            title="Like"
          >
            ❤️ {post.likesCount}
          </button>

          <button
            className={`${styles["stat-btn"]} ${styles["dislike-btn"]}`}
            onClick={e => e.stopPropagation()}
            title="Dislike"
          >
            👎 Dislike
          </button>

          <span
            className={`${styles["stat-btn"]} ${styles["comment-btn"]}`}
            title="Comments"
          >
            💬 {post.commentsCount}
          </span>

          <span className={styles["stat-btn"]} title="Views">
            👁️ {post.views}
          </span>
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className={styles["post-tags"]}>
            {post.tags.slice(0, 3).map(tag => (
              <span key={tag} className={styles["tag"]}>
                #{tag}
              </span>
            ))}
          </div>
        )}

        <time className={styles["post-date"]}>
          {new Date(post.createdAt).toLocaleDateString()}
        </time>
      </div>
    </article>
  )
}
