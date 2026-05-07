import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit"
import {
  commentAPI,
  Comment,
  CreateCommentPayload,
} from "../../services/commentService"

interface CommentsState {
  comments: Comment[]
  currentComment: Comment | null
  loading: boolean
  error: string | null
  totalPages: number
  currentPage: number
}

const initialState: CommentsState = {
  comments: [],
  currentComment: null,
  loading: false,
  error: null,
  totalPages: 0,
  currentPage: 1,
}

// Thunks
export const getPostComments = createAsyncThunk(
  "comments/getPostComments",
  async (
    {
      postId,
      page = 1,
      limit = 10,
    }: { postId: string; page?: number; limit?: number },
    { rejectWithValue },
  ) => {
    try {
      const response = await commentAPI.getPostComments(postId, page, limit)
      return response.data
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.msg || "Failed to fetch comments",
      )
    }
  },
)

export const createComment = createAsyncThunk(
  "comments/createComment",
  async (
    { postId, data }: { postId: string; data: CreateCommentPayload },
    { rejectWithValue },
  ) => {
    try {
      const response = await commentAPI.createComment(postId, data)
      return response.data.comment
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.msg || "Failed to create comment",
      )
    }
  },
)

export const updateComment = createAsyncThunk(
  "comments/updateComment",
  async (
    { commentId, content }: { commentId: string; content: string },
    { rejectWithValue },
  ) => {
    try {
      const response = await commentAPI.updateComment(commentId, { content })
      return response.data.comment
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.msg || "Failed to update comment",
      )
    }
  },
)

export const deleteComment = createAsyncThunk(
  "comments/deleteComment",
  async (commentId: string, { rejectWithValue }) => {
    try {
      await commentAPI.deleteComment(commentId)
      return commentId
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.msg || "Failed to delete comment",
      )
    }
  },
)

export const likeComment = createAsyncThunk(
  "comments/likeComment",
  async (commentId: string, { rejectWithValue }) => {
    try {
      const response = await commentAPI.likeComment(commentId)
      return { commentId, likesCount: response.data.likesCount }
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.msg || "Failed to like comment",
      )
    }
  },
)

export const unlikeComment = createAsyncThunk(
  "comments/unlikeComment",
  async (commentId: string, { rejectWithValue }) => {
    try {
      const response = await commentAPI.unlikeComment(commentId)
      return { commentId, likesCount: response.data.likesCount }
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.msg || "Failed to unlike comment",
      )
    }
  },
)

const commentsSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {
    clearError: state => {
      state.error = null
    },
  },
  extraReducers: builder => {
    builder
      // Get Post Comments
      .addCase(getPostComments.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(
        getPostComments.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.loading = false
          state.comments = action.payload.comments
          state.totalPages = action.payload.totalPages
          state.currentPage = action.payload.currentPage
        },
      )
      .addCase(getPostComments.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      // Create Comment
      .addCase(
        createComment.fulfilled,
        (state, action: PayloadAction<Comment>) => {
          state.comments.unshift(action.payload)
        },
      )
      // Update Comment
      .addCase(
        updateComment.fulfilled,
        (state, action: PayloadAction<Comment>) => {
          const index = state.comments.findIndex(
            c => c._id === action.payload._id,
          )
          if (index !== -1) {
            state.comments[index] = action.payload
          }
        },
      )
      // Delete Comment
      .addCase(
        deleteComment.fulfilled,
        (state, action: PayloadAction<string>) => {
          state.comments = state.comments.filter(c => c._id !== action.payload)
        },
      )
      // Like Comment
      .addCase(likeComment.fulfilled, (state, action: PayloadAction<any>) => {
        const comment = state.comments.find(
          c => c._id === action.payload.commentId,
        )
        if (comment) {
          comment.likesCount = action.payload.likesCount
        }
      })
      // Unlike Comment
      .addCase(unlikeComment.fulfilled, (state, action: PayloadAction<any>) => {
        const comment = state.comments.find(
          c => c._id === action.payload.commentId,
        )
        if (comment) {
          comment.likesCount = action.payload.likesCount
        }
      })
  },
})

export const { clearError } = commentsSlice.actions
export default commentsSlice.reducer
