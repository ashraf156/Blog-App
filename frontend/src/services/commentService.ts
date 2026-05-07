import axiosInstance from "./api"

export interface Comment {
  _id: string
  content: string
  author: {
    _id: string
    username: string
    avatar?: string
    email: string
  }
  post: string
  likes: string[]
  likesCount: number
  replies: Comment[]
  parentComment?: string
  createdAt: string
  updatedAt: string
}

export interface CreateCommentPayload {
  content: string
  parentComment?: string
}

export interface CommentsResponse {
  comments: Comment[]
  totalPages: number
  currentPage: number
  total: number
}

// Comment APIs
export const commentAPI = {
  createComment: (postId: string, data: CreateCommentPayload) =>
    axiosInstance.post<{ msg: string; comment: Comment }>(
      `/comments/post/${postId}`,
      data,
    ),

  getPostComments: (postId: string, page = 1, limit = 10) =>
    axiosInstance.get<CommentsResponse>(`/comments/post/${postId}`, {
      params: { page, limit },
    }),

  getComment: (commentId: string) =>
    axiosInstance.get<{ comment: Comment }>(`/comments/${commentId}`),

  updateComment: (commentId: string, data: { content: string }) =>
    axiosInstance.put<{ msg: string; comment: Comment }>(
      `/comments/${commentId}`,
      data,
    ),

  deleteComment: (commentId: string) =>
    axiosInstance.delete<{ msg: string }>(`/comments/${commentId}`),

  likeComment: (commentId: string) =>
    axiosInstance.post<{ msg: string; likesCount: number }>(
      `/comments/${commentId}/like`,
    ),

  unlikeComment: (commentId: string) =>
    axiosInstance.post<{ msg: string; likesCount: number }>(
      `/comments/${commentId}/unlike`,
    ),
}
