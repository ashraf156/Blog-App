import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit"
import {
  postAPI,
  Post,
  CreatePostPayload,
  UpdatePostPayload,
} from "../../services/postService"

interface PostsState {
  posts: Post[]
  currentPost: Post | null
  loading: boolean
  error: string | null
  totalPages: number
  currentPage: number
}

const initialState: PostsState = {
  posts: [],
  currentPost: null,
  loading: false,
  error: null,
  totalPages: 0,
  currentPage: 1,
}

// Thunks
export const getAllPosts = createAsyncThunk(
  "posts/getAllPosts",
  async ({ page = 1, limit = 10 }, { rejectWithValue }) => {
    try {
      const response = await postAPI.getAllPosts(page, limit)
      return response.data
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.msg || "Failed to fetch posts",
      )
    }
  },
)

export const getPostById = createAsyncThunk(
  "posts/getPostById",
  async (postId: string, { rejectWithValue }) => {
    try {
      const response = await postAPI.getPostById(postId)
      return response.data.post
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.msg || "Failed to fetch post",
      )
    }
  },
)

export const createPost = createAsyncThunk(
  "posts/createPost",
  async (data: CreatePostPayload, { rejectWithValue }) => {
    try {
      const response = await postAPI.createPost(data)
      return response.data.post
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.msg || "Failed to create post",
      )
    }
  },
)

export const updatePost = createAsyncThunk(
  "posts/updatePost",
  async (
    { postId, data }: { postId: string; data: UpdatePostPayload },
    { rejectWithValue },
  ) => {
    try {
      const response = await postAPI.updatePost(postId, data)
      return response.data.post
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.msg || "Failed to update post",
      )
    }
  },
)

export const deletePost = createAsyncThunk(
  "posts/deletePost",
  async (postId: string, { rejectWithValue }) => {
    try {
      await postAPI.deletePost(postId)
      return postId
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.msg || "Failed to delete post",
      )
    }
  },
)

export const likePost = createAsyncThunk(
  "posts/likePost",
  async (postId: string, { rejectWithValue }) => {
    try {
      const response = await postAPI.likePost(postId)
      return { postId, likesCount: response.data.likesCount }
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.msg || "Failed to like post")
    }
  },
)

export const unlikePost = createAsyncThunk(
  "posts/unlikePost",
  async (postId: string, { rejectWithValue }) => {
    try {
      const response = await postAPI.unlikePost(postId)
      return { postId, likesCount: response.data.likesCount }
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.msg || "Failed to unlike post",
      )
    }
  },
)

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    clearError: state => {
      state.error = null
    },
  },
  extraReducers: builder => {
    builder
      // Get All Posts
      .addCase(getAllPosts.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(getAllPosts.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false
        state.posts = action.payload.posts
        state.totalPages = action.payload.totalPages
        state.currentPage = action.payload.currentPage
      })
      .addCase(getAllPosts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Get Post By ID
      .addCase(getPostById.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(getPostById.fulfilled, (state, action: PayloadAction<Post>) => {
        state.loading = false
        state.currentPost = action.payload
      })
      .addCase(getPostById.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Create Post
      .addCase(createPost.fulfilled, (state, action: PayloadAction<Post>) => {
        state.posts.unshift(action.payload)
      })
      // Update Post
      .addCase(updatePost.fulfilled, (state, action: PayloadAction<Post>) => {
        const index = state.posts.findIndex(p => p._id === action.payload._id)
        if (index !== -1) {
          state.posts[index] = action.payload
        }
        if (state.currentPost?._id === action.payload._id) {
          state.currentPost = action.payload
        }
      })
      // Delete Post
      .addCase(deletePost.fulfilled, (state, action: PayloadAction<string>) => {
        state.posts = state.posts.filter(p => p._id !== action.payload)
      })
      // Like Post
      .addCase(likePost.fulfilled, (state, action: PayloadAction<any>) => {
        const post = state.posts.find(p => p._id === action.payload.postId)
        if (post) {
          post.likesCount = action.payload.likesCount
        }
        if (state.currentPost?._id === action.payload.postId) {
          state.currentPost.likesCount = action.payload.likesCount
        }
      })
      // Unlike Post
      .addCase(unlikePost.fulfilled, (state, action: PayloadAction<any>) => {
        const post = state.posts.find(p => p._id === action.payload.postId)
        if (post) {
          post.likesCount = action.payload.likesCount
        }
        if (state.currentPost?._id === action.payload.postId) {
          state.currentPost.likesCount = action.payload.likesCount
        }
      })
  },
})

export const { clearError } = postsSlice.actions
export default postsSlice.reducer
