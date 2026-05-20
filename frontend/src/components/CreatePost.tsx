import { FC, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAppDispatch, useAuth } from "../app/hooks"
import { createPost } from "../features/posts/postsSlice"
import styles from "./CreatePost.module.css"

const CATEGORIES = ["Technology", "Lifestyle", "Travel", "Food", "Other"]

export const CreatePost: FC = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "Technology",
    tags: "",
    image: "",
  })
  const [imageInput, setImageInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [imageError, setImageError] = useState(false)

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
        createPost({
          title: formData.title,
          content: formData.content,
          category: formData.category,
          tags: formData.tags,
          image: formData.image || undefined,
        }) as any,
      )

      if (result.meta?.requestStatus === "fulfilled") {
        navigate("/")
      } else {
        setError(result.payload || "Failed to create post")
      }
    } catch (err: any) {
      setError(err.message || "Failed to create post")
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className={styles["create-post-container"]}>
        <div className={styles["not-authenticated"]}>
          <p>
            Please <a href="/login">login</a> to create a post
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles["create-post-container"]}>
      <form className={styles["create-post-form"]} onSubmit={handleSubmit}>
        <h1 className={styles["form-title"]}>✍️ Create a New Post</h1>
        <p className={styles["form-subtitle"]}>
          Share your story with the world
        </p>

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
            disabled={loading || !formData.title.trim() || !formData.content.trim()}
            className={styles["submit-btn"]}
          >
            {loading ? "Publishing…" : "🚀 Publish Post"}
          </button>
          <button
            type="button"
            className={styles["cancel-btn"]}
            onClick={() => navigate("/")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
