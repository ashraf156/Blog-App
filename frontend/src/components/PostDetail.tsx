import { FC, useEffect } from "react"
import { usePosts, useAppDispatch, useAuth, useComments } from "../app/hooks"
import {
  getPostById,
  deletePost,
  likePost,
  unlikePost,
} from "../features/posts/postsSlice"
import {
  getPostComments,
  createComment,
  deleteComment,
  likeComment,
  unlikeComment,
} from "../features/comments/commentsSlice"
import { useState } from "react"
import "./PostDetail.module.css"

interface PostDetailProps {
  postId: string
}

export const PostDetail: FC<PostDetailProps> = ({ postId }) => {
  const dispatch = useAppDispatch()
  const { currentPost, loading, error } = usePosts()
  const {
    comments,
    loading: commentsLoading,
    error: commentsError,
  } = useComments()
  const { user } = useAuth()
  const [commentContent, setCommentContent] = useState("")
  const [isLiked, setIsLiked] = useState(false)
  const [commentError, setCommentError] = useState("")
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null)
  const [commentLikes, setCommentLikes] = useState<{ [key: string]: boolean }>(
    {},
  )

  useEffect(() => {
    dispatch(getPostById(postId) as any)
    dispatch(getPostComments({ postId, page: 1, limit: 20 }) as any)
  }, [dispatch, postId])

  useEffect(() => {
    if (currentPost && user) {
      setIsLiked(currentPost.likes.includes(user._id))
    }
  }, [currentPost, user])

  useEffect(() => {
    if (comments && user) {
      const likes: { [key: string]: boolean } = {}
      comments.forEach(comment => {
        likes[comment._id] = comment.likes.includes(user._id)
      })
      setCommentLikes(likes)
    }
  }, [comments, user])

  const handleLike = () => {
    if (!user) {
      window.location.href = "/login"
      return
    }

    if (isLiked) {
      dispatch(unlikePost(postId) as any).then(() => {
        if (currentPost) {
          setIsLiked(false)
        }
      })
    } else {
      dispatch(likePost(postId) as any).then(() => {
        if (currentPost) {
          setIsLiked(true)
        }
      })
    }
  }

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setCommentError("")

    if (!user) {
      window.location.href = "/login"
      return
    }

    if (!commentContent.trim()) {
      setCommentError("Comment cannot be empty")
      return
    }

    dispatch(
      createComment({ postId, data: { content: commentContent } }) as any,
    )
      .then(() => {
        setCommentContent("")
        setCommentError("")
      })
      .catch((err: any) => {
        setCommentError(err.message || "Failed to post comment")
      })
  }

  const handleDeleteComment = (commentId: string) => {
    if (window.confirm("Delete this comment?")) {
      dispatch(deleteComment(commentId) as any).catch((err: any) => {
        setCommentError(err.message || "Failed to delete comment")
      })
    }
  }

  const handleCommentLike = (commentId: string) => {
    if (!user) {
      window.location.href = "/login"
      return
    }

    const isCurrentlyLiked = commentLikes[commentId]

    if (isCurrentlyLiked) {
      dispatch(unlikeComment(commentId) as any)
        .then(() => {
          setCommentLikes(prev => ({ ...prev, [commentId]: false }))
        })
        .catch((err: any) => {
          setCommentError(err.message || "Failed to unlike comment")
        })
    } else {
      dispatch(likeComment(commentId) as any)
        .then(() => {
          setCommentLikes(prev => ({ ...prev, [commentId]: true }))
        })
        .catch((err: any) => {
          setCommentError(err.message || "Failed to like comment")
        })
    }
  }

  if (loading) {
    return <div className="post-detail-loading">Loading post...</div>
  }

  if (error || !currentPost) {
    return <div className="post-detail-error">Post not found</div>
  }

  const isAuthor = user?._id === currentPost.author._id

  return (
    <div className="post-detail-container">
      <article className="post-detail">
        {currentPost.image && (
          <img
            src={currentPost.image}
            alt={currentPost.title}
            className="post-detail-image"
          />
        )}

        <header className="post-detail-header">
          <h1>{currentPost.title}</h1>

          <div className="post-detail-meta">
            <div className="author-info">
              <img
                src={
                  currentPost.author.avatar || "https://via.placeholder.com/50"
                }
                alt={currentPost.author.username}
                className="author-avatar"
              />
              <div>
                <p className="author-name">{currentPost.author.username}</p>
                <p className="post-date">
                  {new Date(currentPost.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>

            <div className="post-actions">
              <button
                className={`like-btn ${isLiked ? "liked" : ""}`}
                onClick={handleLike}
              >
                ❤️ {currentPost.likesCount}
              </button>

              {isAuthor && (
                <button
                  className="delete-btn"
                  onClick={() => {
                    if (confirm("Are you sure?")) {
                      dispatch(deletePost(postId) as any)
                      window.location.href = "/"
                    }
                  }}
                >
                  Delete
                </button>
              )}
            </div>
          </div>

          {currentPost.tags && currentPost.tags.length > 0 && (
            <div className="post-tags">
              {currentPost.tags.map(tag => (
                <span key={tag} className="tag">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <div className="post-content">
          {currentPost.content.split("\n").map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <footer className="post-footer">
          <p>
            👁️ {currentPost.views} views • 💬 {currentPost.commentsCount}{" "}
            comments
          </p>
        </footer>
      </article>

      <section className="comments-section">
        <h2>Comments ({currentPost.commentsCount})</h2>

        {(commentError || commentsError) && (
          <div className="error-message">{commentError || commentsError}</div>
        )}

        {user && (
          <form className="comment-form" onSubmit={handleCommentSubmit}>
            <textarea
              value={commentContent}
              onChange={e => {
                setCommentContent(e.target.value)
                setCommentError("")
              }}
              placeholder="Write a comment..."
              rows={3}
              required
            />
            <button
              type="submit"
              disabled={!commentContent.trim() || commentsLoading}
            >
              {commentsLoading ? "Posting..." : "Post Comment"}
            </button>
          </form>
        )}

        {!user && (
          <div className="comment-login">
            <p>
              <a href="/login">Login</a> to comment
            </p>
          </div>
        )}

        <div className="comments-list">
          {commentsLoading && comments.length === 0 ? (
            <p>Loading comments...</p>
          ) : comments.length > 0 ? (
            comments.map(comment => {
              const isCommentAuthor = user?._id === comment.author._id
              const isCommentLiked = commentLikes[comment._id] || false

              return (
                <div key={comment._id} className="comment">
                  <div className="comment-header">
                    <img
                      src={
                        comment.author.avatar ||
                        "https://via.placeholder.com/40"
                      }
                      alt={comment.author.username}
                      className="comment-avatar"
                    />
                    <div className="comment-author">
                      <p className="author-name">{comment.author.username}</p>
                      <p className="comment-date">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    {isCommentAuthor && (
                      <button
                        className="comment-delete-btn"
                        onClick={() => handleDeleteComment(comment._id)}
                        title="Delete comment"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  <p className="comment-content">{comment.content}</p>

                  <div className="comment-actions">
                    <button
                      className={`comment-like ${isCommentLiked ? "liked" : ""}`}
                      onClick={() => handleCommentLike(comment._id)}
                    >
                      ❤️ {comment.likesCount}
                    </button>
                  </div>
                </div>
              )
            })
          ) : (
            <p className="no-comments">No comments yet. Be the first!</p>
          )}
        </div>
      </section>
    </div>
  )
}
