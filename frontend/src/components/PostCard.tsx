import { FC } from "react"
import { Post } from "../services/postService"
import "./PostCard.module.css"

interface PostCardProps {
  post: Post
  onClick?: () => void
}

export const PostCard: FC<PostCardProps> = ({ post, onClick }) => {
  return (
    <article className="post-card" onClick={onClick}>
      {post.image && (
        <img src={post.image} alt={post.title} className="post-image" />
      )}

      <div className="post-content">
        <div className="post-meta">
          <span className="author">
            <img
              src={post.author.avatar || "https://via.placeholder.com/40"}
              alt={post.author.username}
              className="author-avatar"
            />
            {post.author.username}
          </span>
          <span className="category">{post.category}</span>
        </div>

        <h2 className="post-title">{post.title}</h2>

        <p className="post-excerpt">{post.content.substring(0, 150)}...</p>

        <div className="post-stats">
          <span>👁️ {post.views} views</span>
          <span>❤️ {post.likesCount} likes</span>
          <span>💬 {post.commentsCount} comments</span>
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="post-tags">
            {post.tags.slice(0, 3).map(tag => (
              <span key={tag} className="tag">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <time className="post-date">
          {new Date(post.createdAt).toLocaleDateString()}
        </time>
      </div>
    </article>
  )
}
