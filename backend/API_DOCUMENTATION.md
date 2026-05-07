# Blog Backend API Documentation

## Overview

This is a full-featured Express.js backend for a blogging platform with user authentication, posts, and comments functionality.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Image Upload**: Cloudinary
- **CORS**: Enabled for frontend integration

## Project Structure

```
backend/
├── config/
│   ├── db.js                 # MongoDB connection
│   └── cloudinary.js         # Cloudinary image upload config
├── controllers/
│   ├── userController.js     # User operations
│   ├── postController.js     # Post operations
│   └── commentController.js  # Comment operations
├── middleware/
│   └── auth.js               # JWT authentication middleware
├── modles/
│   ├── User.js               # User schema
│   ├── Post.js               # Post schema
│   └── Comment.js            # Comment schema
├── routes/
│   ├── userRoutes.js         # User endpoints
│   ├── postRoutes.js         # Post endpoints
│   └── commentRoutes.js      # Comment endpoints
└── server.js                 # Express server setup
```

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blog_db
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Installation & Setup

```bash
# Install dependencies
npm install

# Start development server with nodemon
npm run server

# Start production server
npm start

# Run both frontend and backend
npm run dev
```

---

## API Endpoints

### Authentication & Users

#### Register User
- **Route**: `POST /api/users/register`
- **Access**: Public
- **Body**:
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "passwordConfirm": "password123"
}
```
- **Response**: User object and JWT token

#### Login User
- **Route**: `POST /api/users/login`
- **Access**: Public
- **Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response**: User object and JWT token

#### Get User Profile
- **Route**: `GET /api/users/profile/:id`
- **Access**: Public
- **Response**: User details with posts, followers, and following

#### Update User Profile
- **Route**: `PUT /api/users/update/:id`
- **Access**: Private (requires JWT token)
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
```json
{
  "username": "newusername",
  "bio": "Updated bio",
  "avatar": "image_url"
}
```

#### Follow User
- **Route**: `POST /api/users/follow/:userId`
- **Access**: Private (requires JWT token)
- **Headers**: `Authorization: Bearer <token>`

#### Unfollow User
- **Route**: `POST /api/users/unfollow/:userId`
- **Access**: Private (requires JWT token)
- **Headers**: `Authorization: Bearer <token>`

---

### Posts

#### Create Post
- **Route**: `POST /api/posts`
- **Access**: Private (requires JWT token)
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
```json
{
  "title": "My First Blog Post",
  "content": "This is the content of my blog post...",
  "image": "image_url",
  "tags": "javascript, nodejs, express",
  "category": "Technology"
}
```
- **Response**: Created post object

#### Get All Posts
- **Route**: `GET /api/posts?page=1&limit=10`
- **Access**: Public
- **Query Parameters**:
  - `page`: Page number (default: 1)
  - `limit`: Posts per page (default: 10)
- **Response**: Array of posts with pagination

#### Get Post by ID
- **Route**: `GET /api/posts/:id`
- **Access**: Public
- **Response**: Single post with comments and author details

#### Update Post
- **Route**: `PUT /api/posts/:id`
- **Access**: Private (only post author)
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
```json
{
  "title": "Updated Title",
  "content": "Updated content",
  "category": "Technology",
  "published": true
}
```

#### Delete Post
- **Route**: `DELETE /api/posts/:id`
- **Access**: Private (only post author)
- **Headers**: `Authorization: Bearer <token>`

#### Like Post
- **Route**: `POST /api/posts/:id/like`
- **Access**: Private (requires JWT token)
- **Headers**: `Authorization: Bearer <token>`

#### Unlike Post
- **Route**: `POST /api/posts/:id/unlike`
- **Access**: Private (requires JWT token)
- **Headers**: `Authorization: Bearer <token>`

#### Get User Posts
- **Route**: `GET /api/posts/user/:userId?page=1&limit=10`
- **Access**: Public
- **Response**: All posts by specific user with pagination

---

### Comments

#### Create Comment
- **Route**: `POST /api/comments/post/:postId`
- **Access**: Private (requires JWT token)
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
```json
{
  "content": "Great post! I learned a lot.",
  "parentComment": "optional_comment_id_for_reply"
}
```
- **Response**: Created comment object

#### Get Post Comments
- **Route**: `GET /api/comments/post/:postId?page=1&limit=10`
- **Access**: Public
- **Query Parameters**:
  - `page`: Page number (default: 1)
  - `limit`: Comments per page (default: 10)
- **Response**: Array of comments with replies

#### Get Single Comment
- **Route**: `GET /api/comments/:commentId`
- **Access**: Public
- **Response**: Comment with replies and author details

#### Update Comment
- **Route**: `PUT /api/comments/:commentId`
- **Access**: Private (only comment author)
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
```json
{
  "content": "Updated comment text"
}
```

#### Delete Comment
- **Route**: `DELETE /api/comments/:commentId`
- **Access**: Private (only comment author)
- **Headers**: `Authorization: Bearer <token>`

#### Like Comment
- **Route**: `POST /api/comments/:commentId/like`
- **Access**: Private (requires JWT token)
- **Headers**: `Authorization: Bearer <token>`

#### Unlike Comment
- **Route**: `POST /api/comments/:commentId/unlike`
- **Access**: Private (requires JWT token)
- **Headers**: `Authorization: Bearer <token>`

---

## Response Format

### Success Response (2xx)
```json
{
  "msg": "Operation successful",
  "data": {}
}
```

### Error Response (4xx, 5xx)
```json
{
  "msg": "Error message describing what went wrong"
}
```

---

## Authentication

All private endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

Tokens are returned during login/registration and are valid for 7 days (configurable via `JWT_EXPIRE`).

---

## Database Schemas

### User Schema
```javascript
{
  username: String (unique, required),
  email: String (unique, required),
  password: String (hashed, required),
  bio: String,
  avatar: String,
  isVerified: Boolean,
  posts: [ObjectId],
  followers: [ObjectId],
  following: [ObjectId],
  timestamps: true
}
```

### Post Schema
```javascript
{
  title: String (required),
  content: String (required),
  author: ObjectId (ref: User),
  image: String,
  tags: [String],
  category: String (enum),
  likes: [ObjectId],
  likesCount: Number,
  comments: [ObjectId],
  commentsCount: Number,
  views: Number,
  published: Boolean,
  timestamps: true
}
```

### Comment Schema
```javascript
{
  content: String (required),
  author: ObjectId (ref: User),
  post: ObjectId (ref: Post),
  likes: [ObjectId],
  likesCount: Number,
  replies: [ObjectId],
  parentComment: ObjectId (for nested comments),
  timestamps: true
}
```

---

## Best Practices Implemented

✅ **Authentication**: JWT-based token authentication
✅ **Password Security**: Passwords hashed with bcryptjs (10 salt rounds)
✅ **Input Validation**: All inputs validated before database operations
✅ **Error Handling**: Comprehensive try-catch blocks with appropriate HTTP status codes
✅ **Authorization**: Permission checks (e.g., only post author can delete)
✅ **Database Indexing**: Indexes on frequently queried fields
✅ **CORS**: Enabled for frontend integration
✅ **Pagination**: Implemented for listing endpoints
✅ **Population**: Mongoose populate for related data
✅ **Timestamps**: Auto-created and updated timestamps

---

## Testing the API

### Using cURL

```bash
# Register user
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }'

# Create post (with token)
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "title": "My Post",
    "content": "Post content here",
    "category": "Technology"
  }'
```

### Using Postman
1. Import the routes into Postman
2. Set up environment variables for `BASE_URL` and `token`
3. Test each endpoint

---

## Common Errors

| Status | Error | Solution |
|--------|-------|----------|
| 400 | "Email already in use" | Use a different email address |
| 400 | "Username already taken" | Choose a different username |
| 401 | "Not authorized to access this route" | Include valid JWT token in headers |
| 403 | "Not authorized to update this post" | Only post author can update |
| 404 | "Post not found" | Verify post ID exists |
| 500 | Server error | Check server logs and database connection |

---

## Future Enhancements

- [ ] Email verification
- [ ] Password reset functionality
- [ ] Search posts functionality
- [ ] Trending posts
- [ ] User notifications
- [ ] Draft posts feature
- [ ] Post scheduling
- [ ] Analytics dashboard
- [ ] Social sharing
- [ ] Rate limiting

---

## License

ISC

## Support

For issues or questions, please create an issue on the GitHub repository.
