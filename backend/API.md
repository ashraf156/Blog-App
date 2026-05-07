# BlogApp API Documentation

Complete API reference for the BlogApp backend.

## Base URL

```
http://localhost:5000/api
```

## Authentication

Most endpoints require JWT authentication. Include token in header:

```
Authorization: Bearer <your_jwt_token>
```

## Response Format

All responses are JSON:

```javascript
{
  "msg": "Success message or error",
  "data": { /* response data */ },
  "error": "Error message if applicable"
}
```

---

## User Endpoints

### Register User

Create a new user account.

```
POST /users/register
```

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response (201):**
```json
{
  "msg": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "username": "john_doe",
      "email": "john@example.com",
      "avatar": null,
      "bio": "",
      "followers": [],
      "following": [],
      "createdAt": "2024-01-01T00:00:00Z"
    }
  }
}
```

**Error Cases:**
- `400` - User already exists
- `400` - Passwords don't match
- `400` - Missing fields

---

### Login User

Authenticate and get JWT token.

```
POST /users/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "msg": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "username": "john_doe",
      "email": "john@example.com",
      "avatar": "https://example.com/avatar.jpg",
      "bio": "Software developer",
      "followers": ["507f1f77bcf86cd799439012"],
      "following": ["507f1f77bcf86cd799439013"],
      "createdAt": "2024-01-01T00:00:00Z"
    }
  }
}
```

**Error Cases:**
- `400` - Invalid email or password
- `404` - User not found

---

### Get User Profile

Retrieve a user's public profile.

```
GET /users/profile/:id
```

**Parameters:**
- `id` - User ID (path parameter)

**Response (200):**
```json
{
  "msg": "User profile retrieved",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "username": "john_doe",
      "email": "john@example.com",
      "avatar": "https://example.com/avatar.jpg",
      "bio": "Software developer",
      "followers": ["507f1f77bcf86cd799439012"],
      "following": ["507f1f77bcf86cd799439013"],
      "posts": ["507f1f77bcf86cd799439014"]
    }
  }
}
```

**Error Cases:**
- `404` - User not found

---

### Update Profile

Update authenticated user's profile. ⚠️ **Requires authentication**

```
PUT /users/profile
```

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "username": "jane_doe",
  "bio": "Updated bio",
  "avatar": "https://example.com/new-avatar.jpg"
}
```

**Response (200):**
```json
{
  "msg": "Profile updated successfully",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "username": "jane_doe",
      "email": "john@example.com",
      "avatar": "https://example.com/new-avatar.jpg",
      "bio": "Updated bio"
    }
  }
}
```

---

### Follow User

Follow another user. ⚠️ **Requires authentication**

```
POST /users/:id/follow
```

**Parameters:**
- `id` - User ID to follow (path parameter)

**Response (200):**
```json
{
  "msg": "User followed successfully"
}
```

**Error Cases:**
- `404` - User not found
- `400` - Can't follow yourself

---

### Unfollow User

Unfollow a user. ⚠️ **Requires authentication**

```
DELETE /users/:id/follow
```

**Parameters:**
- `id` - User ID to unfollow (path parameter)

**Response (200):**
```json
{
  "msg": "User unfollowed successfully"
}
```

---

## Post Endpoints

### Get All Posts

Retrieve paginated list of all posts.

```
GET /posts?page=1&limit=10
```

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Posts per page (default: 10)

**Response (200):**
```json
{
  "msg": "Posts retrieved successfully",
  "data": {
    "posts": [
      {
        "_id": "507f1f77bcf86cd799439014",
        "title": "My First Post",
        "content": "This is my first blog post...",
        "image": "https://example.com/image.jpg",
        "author": {
          "_id": "507f1f77bcf86cd799439011",
          "username": "john_doe",
          "avatar": "https://example.com/avatar.jpg"
        },
        "category": "Technology",
        "tags": ["blog", "first"],
        "likes": [],
        "likesCount": 5,
        "commentsCount": 2,
        "views": 150,
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ],
    "totalPosts": 42,
    "currentPage": 1,
    "totalPages": 5
  }
}
```

---

### Create Post

Create a new blog post. ⚠️ **Requires authentication**

```
POST /posts
```

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "My First Post",
  "content": "This is my first blog post content...",
  "image": "https://example.com/image.jpg",
  "category": "Technology",
  "tags": ["blog", "javascript", "react"]
}
```

**Response (201):**
```json
{
  "msg": "Post created successfully",
  "data": {
    "post": {
      "_id": "507f1f77bcf86cd799439014",
      "title": "My First Post",
      "content": "This is my first blog post content...",
      "image": "https://example.com/image.jpg",
      "author": "507f1f77bcf86cd799439011",
      "category": "Technology",
      "tags": ["blog", "javascript", "react"],
      "likes": [],
      "likesCount": 0,
      "commentsCount": 0,
      "views": 0,
      "createdAt": "2024-01-01T00:00:00Z"
    }
  }
}
```

---

### Get Post By ID

Retrieve a single post by ID. Increments view count.

```
GET /posts/:id
```

**Parameters:**
- `id` - Post ID (path parameter)

**Response (200):**
```json
{
  "msg": "Post retrieved successfully",
  "data": {
    "post": {
      "_id": "507f1f77bcf86cd799439014",
      "title": "My First Post",
      "content": "This is my first blog post content...",
      "image": "https://example.com/image.jpg",
      "author": {
        "_id": "507f1f77bcf86cd799439011",
        "username": "john_doe",
        "avatar": "https://example.com/avatar.jpg"
      },
      "category": "Technology",
      "tags": ["blog", "javascript"],
      "likes": ["507f1f77bcf86cd799439012"],
      "likesCount": 1,
      "commentsCount": 3,
      "views": 151,
      "createdAt": "2024-01-01T00:00:00Z"
    }
  }
}
```

---

### Update Post

Update a post. ⚠️ **Requires authentication** (author only)

```
PUT /posts/:id
```

**Headers:**
```
Authorization: Bearer <token>
```

**Parameters:**
- `id` - Post ID (path parameter)

**Request Body:**
```json
{
  "title": "Updated Title",
  "content": "Updated content...",
  "tags": ["updated", "blog"]
}
```

**Response (200):**
```json
{
  "msg": "Post updated successfully",
  "data": {
    "post": { /* updated post object */ }
  }
}
```

**Error Cases:**
- `403` - Not authorized to update (not author)
- `404` - Post not found

---

### Delete Post

Delete a post. ⚠️ **Requires authentication** (author only)

```
DELETE /posts/:id
```

**Headers:**
```
Authorization: Bearer <token>
```

**Parameters:**
- `id` - Post ID (path parameter)

**Response (200):**
```json
{
  "msg": "Post deleted successfully"
}
```

---

### Like Post

Like a post. ⚠️ **Requires authentication**

```
POST /posts/:id/like
```

**Headers:**
```
Authorization: Bearer <token>
```

**Parameters:**
- `id` - Post ID (path parameter)

**Response (200):**
```json
{
  "msg": "Post liked successfully",
  "data": {
    "likesCount": 6
  }
}
```

---

### Unlike Post

Unlike a post. ⚠️ **Requires authentication**

```
DELETE /posts/:id/like
```

**Headers:**
```
Authorization: Bearer <token>
```

**Parameters:**
- `id` - Post ID (path parameter)

**Response (200):**
```json
{
  "msg": "Post unliked successfully",
  "data": {
    "likesCount": 5
  }
}
```

---

## Comment Endpoints

### Get Comments

Get comments for a specific post.

```
GET /comments?postId=<post_id>&page=1&limit=10
```

**Query Parameters:**
- `postId` - Post ID (required)
- `page` - Page number (default: 1)
- `limit` - Comments per page (default: 10)

**Response (200):**
```json
{
  "msg": "Comments retrieved successfully",
  "data": {
    "comments": [
      {
        "_id": "507f1f77bcf86cd799439015",
        "content": "Great post!",
        "author": {
          "_id": "507f1f77bcf86cd799439012",
          "username": "jane_doe",
          "avatar": "https://example.com/avatar2.jpg"
        },
        "post": "507f1f77bcf86cd799439014",
        "parentComment": null,
        "likes": [],
        "likesCount": 2,
        "replies": [],
        "createdAt": "2024-01-01T01:00:00Z"
      }
    ],
    "totalComments": 3,
    "currentPage": 1
  }
}
```

---

### Create Comment

Create a new comment on a post. ⚠️ **Requires authentication**

```
POST /comments
```

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "content": "Great post!",
  "postId": "507f1f77bcf86cd799439014",
  "parentComment": null
}
```

For nested replies, include `parentComment`:
```json
{
  "content": "Reply to comment",
  "postId": "507f1f77bcf86cd799439014",
  "parentComment": "507f1f77bcf86cd799439015"
}
```

**Response (201):**
```json
{
  "msg": "Comment created successfully",
  "data": {
    "comment": {
      "_id": "507f1f77bcf86cd799439016",
      "content": "Great post!",
      "author": "507f1f77bcf86cd799439012",
      "post": "507f1f77bcf86cd799439014",
      "parentComment": null,
      "likes": [],
      "likesCount": 0,
      "replies": [],
      "createdAt": "2024-01-01T01:00:00Z"
    }
  }
}
```

---

### Get Single Comment

Retrieve a specific comment.

```
GET /comments/:id
```

**Parameters:**
- `id` - Comment ID (path parameter)

**Response (200):**
```json
{
  "msg": "Comment retrieved successfully",
  "data": {
    "comment": { /* comment object */ }
  }
}
```

---

### Update Comment

Update a comment. ⚠️ **Requires authentication** (author only)

```
PUT /comments/:id
```

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "content": "Updated comment content"
}
```

**Response (200):**
```json
{
  "msg": "Comment updated successfully",
  "data": {
    "comment": { /* updated comment */ }
  }
}
```

---

### Delete Comment

Delete a comment. ⚠️ **Requires authentication** (author only)

```
DELETE /comments/:id
```

**Headers:**
```
Authorization: Bearer <token>
```

**Parameters:**
- `id` - Comment ID (path parameter)

**Response (200):**
```json
{
  "msg": "Comment deleted successfully"
}
```

---

### Like Comment

Like a comment. ⚠️ **Requires authentication**

```
POST /comments/:id/like
```

**Headers:**
```
Authorization: Bearer <token>
```

**Parameters:**
- `id` - Comment ID (path parameter)

**Response (200):**
```json
{
  "msg": "Comment liked successfully",
  "data": {
    "likesCount": 3
  }
}
```

---

### Unlike Comment

Unlike a comment. ⚠️ **Requires authentication**

```
DELETE /comments/:id/like
```

**Headers:**
```
Authorization: Bearer <token>
```

**Parameters:**
- `id` - Comment ID (path parameter)

**Response (200):**
```json
{
  "msg": "Comment unliked successfully",
  "data": {
    "likesCount": 2
  }
}
```

---

## Error Responses

### 400 - Bad Request
```json
{
  "msg": "Invalid input",
  "error": "Email is required"
}
```

### 401 - Unauthorized
```json
{
  "msg": "No token, authorization denied",
  "error": "Unauthorized"
}
```

### 403 - Forbidden
```json
{
  "msg": "Not authorized to perform this action",
  "error": "Forbidden"
}
```

### 404 - Not Found
```json
{
  "msg": "User not found",
  "error": "Not Found"
}
```

### 500 - Server Error
```json
{
  "msg": "Server error",
  "error": "Internal server error"
}
```

---

## Status Codes Reference

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Auth required |
| 403 | Forbidden - Not authorized |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Internal error |

---

## Rate Limiting

Currently no rate limiting implemented. Recommended for production:
- 100 requests per 15 minutes for authenticated users
- 20 requests per 15 minutes for unauthenticated users

---

## Pagination

For endpoints returning lists (posts, comments):
- Default page: 1
- Default limit: 10
- Maximum limit: 100

---

## Authentication Flow

1. **Register**: `POST /users/register` → Get token
2. **Store Token**: Save in localStorage
3. **Use Token**: Include in `Authorization: Bearer <token>` header
4. **On 401**: Token expired, redirect to login and re-authenticate

---

## Examples Using cURL

### Register
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Get Posts
```bash
curl http://localhost:5000/api/posts?page=1&limit=10
```

### Create Post (with token)
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Post",
    "content": "Post content...",
    "tags": ["blog"],
    "category": "Tech"
  }'
```

---

## Related Docs

- [Backend Setup](BACKEND_SETUP.md)
- [Frontend Setup](../frontend/FRONTEND_SETUP.md)
- [Main README](../README.md)

---

**Last Updated**: 2024
**Version**: 1.0.0
