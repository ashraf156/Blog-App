# BlogApp - Backend Setup Guide

## Overview

The backend is a RESTful API built with Express.js and MongoDB. It handles user authentication, post management, comments, and social features.

## Tech Stack

- **Express.js 5.2** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose 9.6** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Cloudinary** - Image upload service
- **CORS** - Cross-origin requests
- **dotenv** - Environment configuration

## Prerequisites

- Node.js 16+
- MongoDB (local or Atlas)
- npm or yarn
- Cloudinary account (optional, for image uploads)

## Installation

### 1. Navigate to Backend Directory

```bash
cd backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Environment File

Create a `.env` file in the backend directory:

```env
# Server
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/blogapp

# Authentication
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Cloudinary (Optional - for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Environment
NODE_ENV=development
```

### 4. Verify MongoDB is Running

**For local MongoDB:**
```bash
mongod
```

**For MongoDB Atlas (cloud):**
- Create account at mongodb.com
- Get connection string
- Use it as MONGODB_URI in .env

### 5. Start the Server

```bash
npm start
```

Server will start at `http://localhost:5000`

## Project Structure

```
backend/
├── server.js               # Entry point
├── config/
│   ├── db.js             # MongoDB connection
│   └── cloudinary.js     # Cloudinary setup (optional)
├── controllers/
│   ├── userController.js     # User operations
│   ├── postController.js     # Post CRUD
│   └── commentController.js  # Comment CRUD
├── models/
│   ├── User.js           # User schema
│   ├── Post.js           # Post schema
│   └── Comment.js        # Comment schema
├── routes/
│   ├── userRoutes.js     # User endpoints
│   ├── postRoutes.js     # Post endpoints
│   └── commentRoutes.js  # Comment endpoints
├── middleware/
│   └── auth.js           # JWT verification
├── package.json
└── .env                  # Environment variables
```

## API Endpoints

### Users

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/users/register` | ❌ | Register new user |
| POST | `/api/users/login` | ❌ | Login user |
| GET | `/api/users/profile/:id` | ❌ | Get user profile |
| PUT | `/api/users/profile` | ✅ | Update profile |
| POST | `/api/users/:id/follow` | ✅ | Follow user |
| DELETE | `/api/users/:id/follow` | ✅ | Unfollow user |

### Posts

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/posts` | ❌ | Get all posts (paginated) |
| POST | `/api/posts` | ✅ | Create post |
| GET | `/api/posts/:id` | ❌ | Get single post |
| PUT | `/api/posts/:id` | ✅ | Update post |
| DELETE | `/api/posts/:id` | ✅ | Delete post |
| POST | `/api/posts/:id/like` | ✅ | Like post |
| DELETE | `/api/posts/:id/like` | ✅ | Unlike post |

### Comments

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/comments` | ❌ | Get comments (query: postId) |
| POST | `/api/comments` | ✅ | Create comment |
| GET | `/api/comments/:id` | ❌ | Get single comment |
| PUT | `/api/comments/:id` | ✅ | Update comment |
| DELETE | `/api/comments/:id` | ✅ | Delete comment |
| POST | `/api/comments/:id/like` | ✅ | Like comment |
| DELETE | `/api/comments/:id/like` | ✅ | Unlike comment |

## Database Models

### User Schema

```javascript
{
  _id: ObjectId,
  username: String (unique, required),
  email: String (unique, required),
  password: String (hashed, required),
  avatar: String (URL),
  bio: String,
  followers: [ObjectId],
  following: [ObjectId],
  posts: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

**Key Methods:**
- `comparePassword(password)` - Verify password during login
- Pre-save hook hashes password with bcryptjs (10 salt rounds)

### Post Schema

```javascript
{
  _id: ObjectId,
  title: String (required),
  content: String (required),
  image: String (URL, optional),
  author: ObjectId (ref: User),
  category: String,
  tags: [String],
  likes: [ObjectId],
  likesCount: Number (default: 0),
  commentsCount: Number (default: 0),
  views: Number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- Text index on title, content, tags for search
- Index on author for filtering
- Index on createdAt for sorting

### Comment Schema

```javascript
{
  _id: ObjectId,
  content: String (required),
  author: ObjectId (ref: User),
  post: ObjectId (ref: Post),
  parentComment: ObjectId (for nested replies),
  likes: [ObjectId],
  likesCount: Number (default: 0),
  replies: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

**Features:**
- Supports nested replies (parentComment field)
- Auto-increments commentsCount on Post

## Authentication

### JWT Implementation

1. User registers/logs in with email and password
2. Password verified with bcryptjs
3. JWT token generated with user ID
4. Token sent to frontend and stored in localStorage
5. Token included in `Authorization: Bearer <token>` header on protected requests
6. Middleware verifies token and extracts user ID

### Protected Routes

Routes requiring authentication use the `protect` middleware:

```javascript
router.post('/api/posts', protect, createPost)
```

The middleware:
1. Extracts token from Authorization header
2. Verifies signature with JWT_SECRET
3. Sets `req.user.id` for use in controller
4. Returns 401 if invalid/missing token

## Common Issues & Solutions

### "next is not a function" in User Model

**Problem:** Pre-save hook was declared as `async function (next)`

**Solution:** Changed to synchronous function:
```javascript
userSchema.pre('save', function (next) {
  // Don't hash if password isn't modified
  if (!this.isModified('password')) return next()
  
  // Hash password
  const salt = bcrypt.genSaltSync(10)
  this.password = bcrypt.hashSync(this.password, salt)
  next()
})
```

### MongoDB Connection Timeout

**Problem:** Server starting before MongoDB connects

**Solution:** Updated server.js to wait for connection:
```javascript
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}).catch(err => {
  console.error('Failed to connect to database:', err)
  process.exit(1)
})
```

### CORS Errors

**Solution:** CORS is enabled for all origins:
```javascript
app.use(cors())
```

For production, restrict to specific origins:
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}))
```

### "email already in use" Error

**Problem:** No check for existing user before registration

**Solution:** Check with findOne before create:
```javascript
const existingUser = await User.findOne({ email })
if (existingUser) {
  return res.status(400).json({ msg: "User already exists" })
}
```

## Development Scripts

```bash
npm start          # Start server
npm run dev        # Start with nodemon (auto-reload)
npm test          # Run tests
npm run lint      # Run ESLint
```

## Testing with Postman

### 1. Register User
```
POST http://localhost:5000/api/users/register
Body (JSON):
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

### 2. Login
```
POST http://localhost:5000/api/users/login
Body (JSON):
{
  "email": "john@example.com",
  "password": "password123"
}
```

### 3. Create Post (with token)
```
POST http://localhost:5000/api/posts
Headers: Authorization: Bearer <token_from_login>
Body (JSON):
{
  "title": "My First Post",
  "content": "This is my first blog post",
  "tags": ["blog", "first"],
  "category": "General"
}
```

### 4. Get All Posts
```
GET http://localhost:5000/api/posts?page=1&limit=10
```

## Error Handling

All controllers follow consistent error handling:

```javascript
try {
  // Business logic
  res.status(201).json({ msg: "Success", data })
} catch (error) {
  res.status(500).json({ msg: error.message })
}
```

**Status Codes:**
- 200 - Success
- 201 - Created
- 400 - Bad request (validation error)
- 401 - Unauthorized (auth required)
- 403 - Forbidden (not authorized)
- 404 - Not found
- 500 - Server error

## Performance Optimization

### Database Indexes

Mongoose automatically creates indexes on:
- Text search on posts (title, content, tags)
- Author field for filtering
- Post/User references

### Pagination

All list endpoints support pagination:
```javascript
GET /api/posts?page=1&limit=10
```

Controller handles:
```javascript
const page = parseInt(req.query.page) || 1
const limit = parseInt(req.query.limit) || 10
const skip = (page - 1) * limit

const posts = await Post.find()
  .skip(skip)
  .limit(limit)
  .populate('author', 'username avatar email')
```

## Security Best Practices

1. ✅ Passwords hashed with bcryptjs (10 rounds)
2. ✅ JWT tokens for stateless auth
3. ✅ Input validation in controllers
4. ✅ Authorization checks (only author can edit/delete)
5. ✅ Secrets in environment variables
6. ✅ CORS properly configured
7. ⚠️ TODO: Rate limiting
8. ⚠️ TODO: Input sanitization
9. ⚠️ TODO: Helmet.js for security headers

## Deployment

### Deploy to Heroku

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set environment: `heroku config:set JWT_SECRET=xxx`
5. Deploy: `git push heroku main`

### Deploy to Railway

1. Connect GitHub account
2. Create new project
3. Select repository
4. Add MongoDB plugin
5. Set environment variables
6. Deploy

### Deploy to Render

1. Create Render account
2. Create Web Service
3. Connect GitHub repo
4. Add environment variables
5. Deploy

## Environment Variables Checklist

- [ ] PORT set
- [ ] MONGODB_URI points to database
- [ ] JWT_SECRET is strong (24+ characters)
- [ ] NODE_ENV set correctly
- [ ] Cloudinary credentials (if using)

## Next Steps

1. Implement image upload to Cloudinary
2. Add input validation middleware
3. Add rate limiting
4. Implement email notifications
5. Add pagination helpers
6. Implement soft deletes
7. Add activity logging
8. Set up CI/CD pipeline

## Support & Debugging

### Enable Debug Logs

```bash
DEBUG=* npm start
```

### MongoDB Connection Test

```javascript
// In terminal with MongoDB running
mongo
> show dbs
> use blogapp
> db.users.find()
```

### Check Server Health

```bash
curl http://localhost:5000/
```

## Related Documentation

- [Frontend Setup](../frontend/FRONTEND_SETUP.md)
- [API Documentation](API.md)
- [Main README](../README.md)

---

**Last Updated**: 2024
**Status**: Production Ready
