# Blog App - Frontend Setup Guide

## Overview

This is the frontend for a modern blog application built with React, Redux Toolkit, TypeScript, and Vite.

## Features

- **User Authentication**: Register, login, and profile management
- **Blog Posts**: Create, read, update, and delete posts
- **Comments**: Add comments to posts with like functionality
- **Social Features**: Follow/unfollow users
- **Redux State Management**: Centralized application state
- **Type Safety**: Full TypeScript implementation
- **Responsive Design**: Mobile-friendly UI with CSS Modules

## Tech Stack

- **React 19** - UI library
- **Redux Toolkit** - State management
- **React Router 7** - Routing
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Axios** - HTTP client
- **CSS Modules** - Scoped styling

## Prerequisites

- Node.js 16+ installed
- Backend API running on `http://localhost:5000`
- npm or yarn package manager

## Installation

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create environment file**:
   ```bash
   cp .env.example .env
   ```

4. **Update environment variables** (if needed):
   Edit `.env` and ensure the API URL matches your backend:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

## Running the Development Server

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- **`npm run dev`** - Start development server
- **`npm run build`** - Build for production
- **`npm run preview`** - Preview production build
- **`npm run lint`** - Run ESLint
- **`npm run lint:fix`** - Fix ESLint issues
- **`npm run format`** - Format code with Prettier
- **`npm run format:check`** - Check formatting
- **`npm run test`** - Run tests
- **`npm run type-check`** - Check TypeScript types

## Project Structure

```
frontend/
├── src/
│   ├── app/                  # Redux store and hooks
│   │   ├── store.ts         # Redux store configuration
│   │   ├── hooks.ts         # Custom Redux hooks
│   │   └── createAppSlice.ts # App slice
│   ├── features/             # Redux slices (state management)
│   │   ├── auth/            # Authentication slice
│   │   ├── posts/           # Posts slice
│   │   └── comments/        # Comments slice
│   ├── services/             # API service layer
│   │   ├── api.ts           # Axios instance
│   │   ├── userService.ts   # User API calls
│   │   ├── postService.ts   # Post API calls
│   │   └── commentService.ts # Comment API calls
│   ├── components/           # React components
│   │   ├── Navbar.tsx       # Navigation bar
│   │   ├── Home.tsx         # Home/feed page
│   │   ├── Login.tsx        # Login form
│   │   ├── Register.tsx     # Register form
│   │   ├── CreatePost.tsx   # Create post form
│   │   ├── PostDetail.tsx   # Post detail page
│   │   ├── Profile.tsx      # User profile page
│   │   └── ui/              # Reusable UI components
│   ├── utils/                # Utility functions and helpers
│   ├── App.tsx              # Main app component with routing
│   ├── index.css            # Global styles
│   └── main.tsx             # Entry point
├── .env                      # Environment variables
├── .env.example             # Example environment file
├── package.json             # Dependencies and scripts
├── vite.config.ts          # Vite configuration
└── tsconfig.json           # TypeScript configuration
```

## Component Hierarchy

```
App (with Router)
├── Navbar
└── Routes
    ├── Home (PostCard list)
    ├── Login
    ├── Register
    ├── CreatePost (protected)
    ├── PostDetail
    │   └── Comments section
    └── Profile
        └── User posts list
```

## Redux Store Structure

```
store
├── auth (authSlice)
│   ├── user
│   ├── token
│   ├── loading
│   └── error
├── posts (postsSlice)
│   ├── posts[]
│   ├── currentPost
│   ├── loading
│   └── error
└── comments (commentsSlice)
    ├── comments[]
    ├── loading
    └── error
```

## API Integration

The frontend uses Redux Thunks for async API calls. Each feature has a service layer that abstracts API calls:

### User API
- `register(email, password, username)` - Create new account
- `login(email, password)` - Login user
- `getProfile(userId)` - Get user profile
- `updateProfile(data)` - Update user profile
- `followUser(userId)` - Follow a user
- `unfollowUser(userId)` - Unfollow a user

### Post API
- `createPost(data)` - Create new post
- `getAllPosts(page, limit)` - Get paginated posts
- `getPostById(id)` - Get single post
- `updatePost(id, data)` - Update post
- `deletePost(id)` - Delete post
- `likePost(id)` - Like a post
- `unlikePost(id)` - Unlike a post
- `getUserPosts(userId, page, limit)` - Get user's posts

### Comment API
- `createComment(postId, data)` - Create comment
- `getPostComments(postId, page, limit)` - Get post comments
- `deleteComment(id)` - Delete comment
- `likeComment(id)` - Like a comment

## Authentication Flow

1. User registers or logs in
2. Backend returns JWT token and user data
3. Frontend stores token in localStorage
4. Axios interceptor adds token to all requests
5. Protected routes check user state via Redux
6. If token expires (401), user is redirected to login
7. Logout clears token and user data from localStorage

## Protected Routes

Routes that require authentication:
- `/create-post` - Only authenticated users can create posts
- Update/delete posts - Only post author can edit/delete

## Styling

- **CSS Modules** used for component-scoped styles
- **BEM naming convention** for class names
- **Responsive breakpoints**:
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

## Common Patterns

### Fetching Data

```typescript
// In component
useEffect(() => {
  dispatch(getAllPosts({ page: 1, limit: 10 }))
}, [dispatch])

// In Redux slice
export const getAllPosts = createAsyncThunk(
  'posts/getAllPosts',
  async (params) => {
    const response = await postService.getAllPosts(params)
    return response.data
  }
)
```

### Conditional Rendering with Auth

```typescript
const { user } = useAuth()

if (!user) {
  return <Navigate to="/login" />
}

// or

return (
  <>
    {user ? <FollowButton /> : <LoginLink />}
  </>
)
```

### Error Handling

```typescript
const { error } = usePosts()

if (error) {
  return <ErrorMessage message={error} onRetry={() => refetch()} />
}
```

## Deployment

### Build for Production

```bash
npm run build
```

This creates a `dist` folder with optimized production build.

### Environment Variables for Production

Update `.env` with production API URL:
```
VITE_API_URL=https://api.yourdomain.com
```

### Deploy to Vercel

```bash
npm i -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag and drop dist folder to Netlify
```

## Troubleshooting

### CORS Errors

Ensure backend is running and CORS is properly configured:
- Backend should have CORS enabled
- Frontend API URL should match backend URL

### Token Expiration

If seeing 401 errors:
1. Check if token is stored in localStorage
2. Verify token format: should be `Bearer <token>`
3. Check backend JWT_SECRET matches

### Components Not Updating

If Redux state isn't reflecting in UI:
1. Ensure you're using custom hooks (useAuth, usePosts, etc.)
2. Check that dispatch is being called correctly
3. Verify selector is properly extracting state

### Styling Issues

- Check CSS Module imports are correct
- Verify class names match module exports
- Clear browser cache if styles aren't updating

## Performance Optimization

- Code splitting with React.lazy()
- Image optimization
- Bundle analysis with `npm run build`
- Lazy loading routes

## Next Steps

1. Set up CI/CD pipeline (GitHub Actions)
2. Add unit tests with Vitest
3. Implement e2e tests with Cypress
4. Add image upload to Cloudinary
5. Implement search functionality
6. Add pagination for posts
7. Add notifications/toasts
8. Dark mode support

## Support

For issues or questions:
1. Check backend is running and accessible
2. Review console errors in browser DevTools
3. Check Redux DevTools extension for state debugging
4. Review API response format matches interfaces

## License

MIT
