import { FC, useState } from "react"
import { useAppDispatch, useAuth } from "../app/hooks"
import { createPost } from "../features/posts/postsSlice"
import "./CreatePost.module.css"

export const CreatePost: FC = () => {
  const dispatch = useAppDispatch()
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "Technology",
    tags: "",
    image: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      await dispatch(
        createPost({
          title: formData.title,
          content: formData.content,
          category: formData.category,
          tags: formData.tags,
          image: formData.image || undefined,
        }) as any,
      )

      // Reset form and redirect
      setFormData({
        title: "",
        content: "",
        category: "Technology",
        tags: "",
        image: "",
      })
      window.location.href = "/"
    } catch (err: any) {
      setError(err.message || "Failed to create post")
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="create-post-container">
        <div className="not-authenticated">
          <p>
            Please <a href="/login">login</a> to create a post
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="create-post-container">
      <form className="create-post-form" onSubmit={handleSubmit}>
        <h1>Create a New Post</h1>

        {error && <div className="error-message">{error}</div>}

        <div className="form-group">
          <label htmlFor="title">Post Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Enter your post title"
            maxLength={200}
          />
          <small>{formData.title.length}/200</small>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Technology">Technology</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Travel">Travel</option>
              <option value="Food">Food</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="image">Image URL (optional)</label>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="tags">Tags (comma-separated, optional)</label>
          <input
            type="text"
            id="tags"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="javascript, web, tutorial"
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            required
            placeholder="Write your post content here..."
            rows={12}
          />
          <small>{formData.content.length} characters</small>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            disabled={loading || !formData.title || !formData.content}
            className="submit-btn"
          >
            {loading ? "Publishing..." : "Publish Post"}
          </button>
          <a href="/" className="cancel-btn">
            Cancel
          </a>
        </div>
      </form>
    </div>
  )
}
