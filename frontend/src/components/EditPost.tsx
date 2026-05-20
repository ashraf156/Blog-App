import { FC, useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAppDispatch, useAuth, usePosts } from "../app/hooks"
import { getPostById, updatePost, deletePost } from "../features/posts/postsSlice"
import styles from "./CreatePost.module.css"

interface EditPostProps {
  postId: string
}

const CATEGORIES = ["Technology", "Lifestyle", "Travel", "Food", "Other"]

export const EditPost: FC<EditPostProps> = ({ postId }) => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { currentPost, loading: fetchLoading } = usePosts()

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "Technology",
    tags: "",
    image: "",
  })
  const [imageInput, setImageInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState("")
  const [imageError, setImageError] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  // Fetch the post on mount
  useEffect(() => {
    dispatch(getPostById(postId) as any)
  }, [dispatch, postId])

  // Pre-fill form when post loads
  useEffect(() => {
    if (currentPost && currentPost._id === postId) {
      setFormData({
        title: currentPost.title,
        content: currentPost.content,
        category: currentPost.category,
        tags: currentPost.tags?.join(", ") || "",
        image: currentPost.image || "",
      })
      setImageInput(currentPost.image || "")
    }
  }, [currentPost, postId])

  // Guard: only the author can edit
  if (!user) {
    navigate("/login")
    return null
  }

  if (fetchLoading && !currentPost) {
    return (
      <div className={styles["create-post-container"]}>
        <div className={styles["not-authenticated"]}>
          <p>Loading post…</p>
        </div>
      </div>
    )
  }

  if (currentPost && user._id !== currentPost.author._id) {
    navigate("/")
    return null
  }

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleApplyImage = () => {
    setImageError(false)
    setFormData(prev => ({ ...prev, image: imageInput.trim() }))
  }

  const handleClearImage = () => {
    setFormData(prev => ({ ...prev, image: "" }))
    setImageInput("")
    setImageError(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const result = await dispatch(
        updatePost({
          postId,
          data: {
            title: formData.title,
            content: formData.content,
            category: formData.category,
            tags: formData.tags,
            image: formData.image || undefined,
          },
        }) as any,
      )

      if (result.meta?.requestStatus === "fulfilled") {
        navigate(`/post/${postId}`)
      } else {
        setError(result.payload || "Failed to update post")
      }
    } catch (err: any) {
      setError(err.message || "Failed to update post")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await dispatch(deletePost(postId) as any)
      navigate("/")
    } catch (err: any) {
      setError(err.message || "Failed to delete post")
      setDeleting(false)
      setShowDeleteConfirm(false)
    }
  }

  return (
    <div className={styles["create-post-container"]}>
      <form className={styles["create-post-form"]} onSubmit={handleSubmit}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "8px",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div>
            <h1 className={styles["form-title"]}>✏️ Edit Post</h1>
            <p className={styles["form-subtitle"]}>
              Update your post details below
            </p>
          </div>

          {/* Delete button */}
          {!showDeleteConfirm ? (
            <button
              type="button"
              onClick={() => setShowDeleteConfirm(true)}
              style={{
                padding: "10px 20px",
                background: "#fff1f2",
                border: "1.5px solid #f43f5e",
                color: "#f43f5e",
                borderRadius: "30px",
                fontWeight: 700,
                fontSize: "13px",
                cursor: "pointer",
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              🗑️ Delete Post
            </button>
          ) : (
            <div
              style={{
                background: "#fff1f2",
                border: "1.5px solid #f43f5e",
                borderRadius: "12px",
                padding: "12px 16px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "13px",
                fontWeight: 600,
                color: "#f43f5e",
              }}
            >
              <span>Delete this post?</span>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                style={{
                  background: "#f43f5e",
                  color: "white",
                  border: "none",
                  borderRadius: "20px",
                  padding: "6px 14px",
                  fontWeight: 700,
                  cursor: "pointer",
                  fontSize: "13px",
                }}
              >
                {deleting ? "Deleting…" : "Yes, Delete"}
              </button>
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                style={{
                  background: "transparent",
                  border: "1.5px solid #f43f5e",
                  color: "#f43f5e",
                  borderRadius: "20px",
                  padding: "6px 14px",
                  fontWeight: 700,
                  cursor: "pointer",
                  fontSize: "13px",
                }}
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {error && <div className={styles["error-message"]}>⚠️ {error}</div>}

        {/* ── Cover Image ── */}
        <div className={styles["image-upload-area"]}>
          <label>Cover Image</label>
          <div className={styles["image-url-row"]}>
            <input
              type="url"
              placeholder="Paste an image URL (https://...)"
              value={imageInput}
              onChange={e => {
                setImageInput(e.target.value)
                setImageError(false)
              }}
              onKeyDown={e => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  handleApplyImage()
                }
              }}
            />
            <button
              type="button"
              className={styles["submit-btn"]}
              style={{ flex: "none", padding: "12px 20px", fontSize: "13px" }}
              onClick={handleApplyImage}
              disabled={!imageInput.trim()}
            >
              Apply
            </button>
            {formData.image && (
              <button
                type="button"
                className={styles["clear-image-btn"]}
                onClick={handleClearImage}
              >
                ✕ Remove
              </button>
            )}
          </div>

          <div className={styles["image-preview"]}>
            {formData.image && !imageError ? (
              <img
                src={formData.image}
                alt="Cover preview"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className={styles["image-preview-placeholder"]}>
                <span>🖼️</span>
                <span>
                  {imageError
                    ? "⚠️ Could not load image — check the URL"
                    : "Image preview will appear here"}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ── Title ── */}
        <div className={styles["form-group"]}>
          <label htmlFor="title">Post Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Give your post an engaging title…"
            maxLength={200}
          />
          <small>{formData.title.length} / 200</small>
        </div>

        {/* ── Category + Tags ── */}
        <div className={styles["form-row"]}>
          <div className={styles["form-group"]}>
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              {CATEGORIES.map(c => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className={styles["form-group"]}>
            <label htmlFor="tags">Tags (comma-separated)</label>
            <input
              type="text"
              id="tags"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="javascript, web, tutorial"
            />
          </div>
        </div>

        {/* ── Content ── */}
        <div className={styles["form-group"]}>
          <label htmlFor="content">Content *</label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            required
            placeholder="Write your post content here…"
            rows={14}
          />
          <small>{formData.content.length} characters</small>
        </div>

        {/* ── Actions ── */}
        <div className={styles["form-actions"]}>
          <button
            type="submit"
            disabled={
              loading || !formData.title.trim() || !formData.content.trim()
            }
            className={styles["submit-btn"]}
          >
            {loading ? "Saving…" : "💾 Save Changes"}
          </button>
          <button
            type="button"
            className={styles["cancel-btn"]}
            onClick={() => navigate(`/post/${postId}`)}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
