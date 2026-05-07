import axiosInstance from "./api"

export interface Post {
  _id: string
  title: string
  content: string
  author: {
    _id: string
    username: string
    avatar?: string
    email: string
  }
  image?: string
  tags?: string[]
  category: string
  likes: string[]
  likesCount: number
  comments: string[]
  commentsCount: number
  views: number
  published: boolean
  createdAt: string
  updatedAt: string
}

export interface CreatePostPayload {
  title: string
  content: string
  image?: string
  tags?: string
  category: string
}

export interface UpdatePostPayload extends Partial<CreatePostPayload> {
  published?: boolean
}

export interface PostsResponse {
  posts: Post[]
  totalPages: number
  currentPage: number
  total: number
}

// Post APIs
export const postAPI = {
  createPost: (data: CreatePostPayload) =>
    axiosInstance.post<{ msg: string; post: Post }>("/posts", data),

  getAllPosts: (page = 1, limit = 10) =>
    axiosInstance.get<PostsResponse>("/posts", {
      params: { page, limit },
    }),

  getPostById: (postId: string) =>
    axiosInstance.get<{ post: Post }>(`/posts/${postId}`),

  updatePost: (postId: string, data: UpdatePostPayload) =>
    axiosInstance.put<{ msg: string; post: Post }>(`/posts/${postId}`, data),

  deletePost: (postId: string) =>
    axiosInstance.delete<{ msg: string }>(`/posts/${postId}`),

  likePost: (postId: string) =>
    axiosInstance.post<{ msg: string; likesCount: number }>(
      `/posts/${postId}/like`,
    ),

  unlikePost: (postId: string) =>
    axiosInstance.post<{ msg: string; likesCount: number }>(
      `/posts/${postId}/unlike`,
    ),

  getUserPosts: (userId: string, page = 1, limit = 10) =>
    axiosInstance.get<PostsResponse>(`/posts/user/${userId}`, {
      params: { page, limit },
    }),
}
