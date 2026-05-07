# BlogApp - Full Stack Blog Application

A modern, full-stack blog application with user authentication, post management, comments, and social features. Built with React, Redux Toolkit, Express.js, and MongoDB.

## 🌟 Features

### User Features
- ✅ User registration and authentication (JWT)
- ✅ User profiles with follower/following
- ✅ Password hashing with bcryptjs
- ✅ Token-based authentication with auto-refresh
- ✅ Profile management and updates

### Blog Features
- ✅ Create, read, update, delete posts
- ✅ Like/unlike posts
- ✅ View counts on posts
- ✅ Post categories and tags
- ✅ Rich post content with images
- ✅ Full-text search on posts
- ✅ Pagination for large datasets

### Social Features
- ✅ Nested comments with replies
- ✅ Like comments
- ✅ Follow/unfollow users
- ✅ Social activity tracking
- ✅ User-specific post feeds

### Technical Features
- ✅ Type-safe TypeScript frontend
- ✅ Centralized Redux state management
- ✅ Axios interceptors for auth
- ✅ Responsive CSS Module styling
- ✅ MongoDB with Mongoose ODM
- ✅ RESTful API architecture
- ✅ Environment-based configuration

## 🏗️ Architecture

```
BlogApp/
├── backend/              # Express.js API server
│   ├── server.js        # Entry point
│   ├── config/          # Database & cloudinary config
│   ├── modles/          # MongoDB schemas
│   ├── controllers/     # Business logic
│   ├── routes/          # API routes
│   ├── middleware/      # Auth & validation
│   └── package.json
│
├── frontend/            # React TypeScript app
│   ├── src/
│   │   ├── app/        # Redux store & hooks
│   │   ├── features/   # Redux slices
│   │   ├── services/   # API layer
│   │   ├── components/ # React components
│   │   └── utils/      # Helpers
│   ├── vite.config.ts
│   └── package.json
│
└── README.md           # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MongoDB local or Atlas connection
- npm or yarn

### Backend Setup

1. **Navigate to backend**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create `.env` file**:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/blogapp
   JWT_SECRET=your_jwt_secret_key_here
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

4. **Start MongoDB**:
   ```bash
   # If using local MongoDB
   mongod
   ```

5. **Start server**:
   ```bash
   npm start
   # Server runs at http://localhost:5000
   ```

### Frontend Setup

1. **Navigate to frontend**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create `.env` file**:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start development server**:
   ```bash
   npm run dev
   # App runs at http://localhost:5173
   ```

## 📚 API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile/:id` - Get user profile

### Posts
- `GET /api/posts` - Get all posts (paginated)
- `POST /api/posts` - Create post (protected)
- `GET /api/posts/:id` - Get single post
- `PUT /api/posts/:id` - Update post (protected)
- `DELETE /api/posts/:id` - Delete post (protected)
- `POST /api/posts/:id/like` - Like post (protected)
- `DELETE /api/posts/:id/like` - Unlike post (protected)

### Comments
- `GET /api/comments?postId=X` - Get post comments
- `POST /api/comments` - Create comment (protected)
- `DELETE /api/comments/:id` - Delete comment (protected)
- `POST /api/comments/:id/like` - Like comment (protected)

### Users
- `PUT /api/users/profile` - Update profile (protected)
- `POST /api/users/:id/follow` - Follow user (protected)
- `DELETE /api/users/:id/follow` - Unfollow user (protected)

## 🗄️ Database Schema

### User Model
```javascript
{
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  avatar: String,
  bio: String,
  followers: [ObjectId],
  following: [ObjectId],
  posts: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

### Post Model
```javascript
{
  title: String,
  content: String,
  image: String,
  author: ObjectId,
  category: String,
  tags: [String],
  likes: [ObjectId],
  likesCount: Number,
  commentsCount: Number,
  views: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Comment Model
```javascript
{
  content: String,
  author: ObjectId,
  post: ObjectId,
  parentComment: ObjectId (for nested replies),
  likes: [ObjectId],
  likesCount: Number,
  replies: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Authentication

- Uses JWT (JSON Web Tokens) for stateless authentication
- Tokens sent in `Authorization: Bearer <token>` header
- Passwords hashed with bcryptjs (10 salt rounds)
- Protected routes require valid token
- Token stored in localStorage on frontend
- Axios interceptor automatically adds token to requests
- 401 errors redirect to login

## 📱 Frontend Pages

| Route | Component | Auth Required | Description |
|-------|-----------|---------------|-------------|
| `/` | Home | ❌ | Feed with all posts |
| `/login` | Login | ❌ | User login |
| `/register` | Register | ❌ | New user registration |
| `/create-post` | CreatePost | ✅ | Create new post |
| `/post/:id` | PostDetail | ❌ | Single post with comments |
| `/profile/:id` | Profile | ❌ | User profile page |

## 🛠️ Development Scripts

### Backend
```bash
npm start          # Start server
npm run dev        # Start with nodemon (auto-reload)
npm test          # Run tests
```

### Frontend
```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run lint       # Run ESLint
npm run test       # Run tests
npm run format     # Format code
npm run type-check # Check TypeScript
```

## 🎨 Styling

- **CSS Modules** for component-scoped styles
- **Responsive Design**: Mobile-first approach
- **Breakpoints**: 768px (tablet), 1024px (desktop)
- **Color Palette**: 
  - Primary: #667eea
  - Secondary: #f0f0f0
  - Danger: #ff6b6b
  - Success: #10b981

## 📦 Dependencies

### Backend
- express: ^5.0.0
- mongoose: ^9.6.1
- jsonwebtoken: ^9.0.3
- bcryptjs: ^2.4.3
- cors: ^2.8.5
- dotenv: ^16.0.0
- cloudinary: ^1.40.0

### Frontend
- react: ^19.0.0
- react-dom: ^19.0.0
- react-router-dom: ^7.14.2
- @reduxjs/toolkit: ^2.6.1
- react-redux: ^9.2.0
- axios: ^1.16.0
- typescript: ^5.8.0

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error**
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify database name matches

**"next is not a function" Error**
- Fixed in User model: removed async from pre-save hook
- Use `return` instead of `next()`

**CORS Errors**
- Backend CORS is configured for all origins
- Check frontend API URL matches backend

### Frontend Issues

**401 Unauthorized Errors**
- Token might have expired
- Check localStorage has token
- Verify token format in headers

**API Call Failures**
- Ensure backend is running on correct port
- Check VITE_API_URL environment variable
- Open DevTools → Network tab to see requests

**Components Not Updating**
- Check Redux DevTools extension
- Verify selectors in hooks
- Ensure dispatch is called correctly

## 📊 Performance Tips

- Use React.memo for expensive components
- Implement pagination for large datasets
- Optimize images before uploading
- Enable image compression (via Cloudinary)
- Use code splitting with React.lazy()

## 🔄 Common Workflows

### Creating a Post
1. Click "Create Post" button
2. Fill in title, content, tags, category
3. Upload optional image
4. Click "Publish"
5. Redirected to home feed

### Following a User
1. Visit user profile
2. Click "Follow" button
3. User added to your following list
4. See their posts in feed

### Commenting on Post
1. Open post detail page
2. Scroll to comments section
3. Type comment in textarea
4. Click "Post Comment"
5. Comment appears immediately

### Liking a Post
1. On home feed or post detail
2. Click heart icon
3. Like count increases
4. Unlike by clicking again

## 📄 Project Documentation

- [Backend Setup Guide](backend/BACKEND_SETUP.md)
- [Frontend Setup Guide](frontend/FRONTEND_SETUP.md)
- [API Documentation](backend/API.md)

## 🚢 Deployment

### Deploy Backend
- **Heroku**: Recommended for quick deployment
- **Railway**: Modern alternative
- **Render**: Free tier available
- **AWS EC2**: Full control, more complex

### Deploy Frontend
- **Vercel**: Optimized for Vite apps
- **Netlify**: Simple drag-and-drop
- **Cloudflare Pages**: Fast CDN
- **AWS S3 + CloudFront**: Advanced

## 📝 License

MIT License - feel free to use this project

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## 💡 Future Enhancements

- [ ] Real-time notifications with Socket.io
- [ ] Direct messaging between users
- [ ] Email notifications
- [ ] Dark mode support
- [ ] Advanced search and filters
- [ ] Post scheduling
- [ ] Analytics dashboard
- [ ] Admin panel
- [ ] Payment integration
- [ ] API rate limiting

## 📞 Support

For questions or issues:
1. Check troubleshooting section above
2. Review logs in console/terminal
3. Check GitHub Issues
4. Open a new issue with details

## 🎉 Acknowledgments

Built as a learning project for full-stack development with modern JavaScript/React ecosystem.

---

**Last Updated**: 2024
**Version**: 1.0.0
│   ├── middleware/
│   │   └── auth.js               # JWT authentication
│   ├── modles/
│   │   ├── User.js               # User schema
│   │   ├── Post.js               # Post schema
│   │   └── Comment.js            # Comment schema
│   ├── routes/
│   │   ├── userRoutes.js         # User endpoints
│   │   ├── postRoutes.js         # Post endpoints
│   │   └── commentRoutes.js      # Comment endpoints
│   ├── server.js                 # Express app setup
│   ├── API_DOCUMENTATION.md      # API reference
│   └── BACKEND_SETUP.md          # Backend guide
├── frontend/
│   ├── src/
│   │   ├── app/                  # Redux store & hooks
│   │   ├── features/             # Redux slices
│   │   ├── utils/                # Utility functions
│   │   ├── App.tsx               # Main component
│   │   └── main.tsx              # Entry point
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
├── package.json                  # Root package.json
├── .env                          # Environment variables
├── .env.example                  # Environment template
└── README.md                     # This file
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/ashraf156/Blog-App.git
cd Blog-App
```

2. **Install root dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Then edit `.env` with your values:
```env
# MongoDB
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blog_db

# Server
PORT=5000

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d

# Cloudinary (optional - for image uploads)
cloud_name=your_cloudinary_cloud_name
api_key=your_cloudinary_api_key
api_secret=your_cloudinary_api_secret
```

4. **Start the development server**
```bash
# Run both backend and frontend concurrently
npm run dev
```

Or run them separately:
```bash
# Terminal 1: Backend
npm run server

# Terminal 2: Frontend
npm run client
```

---

## 🔧 Available Scripts

### Root Level
```bash
npm run start          # Start production server (backend only)
npm run server         # Start backend with nodemon (auto-reload)
npm run client         # Start frontend (React dev server)
npm run dev            # Start both backend and frontend concurrently
```

### Backend
Located in `backend/` folder - uses Express.js

### Frontend
Located in `frontend/` folder - uses React + TypeScript

---

## 📖 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication
All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

### Main Endpoints

**Users:**
- `POST /users/register` - Register new user
- `POST /users/login` - Login user
- `GET /users/profile/:id` - Get user profile
- `PUT /users/update/:id` - Update profile (auth required)
- `POST /users/follow/:userId` - Follow user (auth required)
- `POST /users/unfollow/:userId` - Unfollow user (auth required)

**Posts:**
- `POST /posts` - Create post (auth required)
- `GET /posts` - Get all posts (paginated)
- `GET /posts/:id` - Get single post
- `PUT /posts/:id` - Update post (auth required)
- `DELETE /posts/:id` - Delete post (auth required)
- `POST /posts/:id/like` - Like post (auth required)
- `POST /posts/:id/unlike` - Unlike post (auth required)
- `GET /posts/user/:userId` - Get user's posts

**Comments:**
- `POST /comments/post/:postId` - Create comment (auth required)
- `GET /comments/post/:postId` - Get post comments
- `GET /comments/:commentId` - Get single comment
- `PUT /comments/:commentId` - Update comment (auth required)
- `DELETE /comments/:commentId` - Delete comment (auth required)
- `POST /comments/:commentId/like` - Like comment (auth required)
- `POST /comments/:commentId/unlike` - Unlike comment (auth required)

**Full API documentation:** See [backend/API_DOCUMENTATION.md](backend/API_DOCUMENTATION.md)

---

## 🧪 Testing

### Using Postman
1. Import the API endpoints
2. Set up environment variables (`BASE_URL`, `token`)
3. Test each endpoint

### Using cURL

**Register User:**
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }'
```

**Create Post:**
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Post",
    "content": "This is my first blog post",
    "category": "Technology"
  }'
```

**Get All Posts:**
```bash
curl http://localhost:5000/api/posts?page=1&limit=10
```

---

## 🛠 Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB + Mongoose
- **Authentication:** JWT (jsonwebtoken)
- **Password Security:** bcryptjs
- **Environment:** dotenv
- **Other:** CORS, cookie-parser, express-fileupload, multer

### Frontend
- **Framework:** React
- **Language:** TypeScript
- **State Management:** Redux Toolkit
- **Build Tool:** Vite
- **Styling:** CSS Modules + Tailwind CSS (optional)
- **Testing:** Vitest

### DevOps
- **Package Manager:** npm
- **Development:** nodemon, concurrently
- **Version Control:** Git

---

## 📝 Environment Setup

### MongoDB Connection
You have two options:

**Option 1: Local MongoDB**
```env
MONGO_URI=mongodb://localhost:27017/blog_db
```

**Option 2: MongoDB Atlas (Cloud)**
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blog_db?retryWrites=true&w=majority
```

### JWT Configuration
```env
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
```

### Image Upload (Optional)
```env
cloud_name=your_cloudinary_name
api_key=your_cloudinary_key
api_secret=your_cloudinary_secret
```

---

## 🐛 Troubleshooting

### MongoDB Connection Failed
- Ensure MongoDB is running locally or Atlas connection string is correct
- Check `MONGO_URI` in `.env` file
- Verify network access (for Atlas users)

### JWT Errors
- Verify `JWT_SECRET` is set in `.env`
- Check token format: `Authorization: Bearer <token>`
- Token may have expired (default 7 days)

### Port Already in Use
```bash
# Change port in .env
PORT=5001

# Or find and kill process using port 5000
npx kill-port 5000
```

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install

# Clear cache
npm cache clean --force
```

---

## 📚 Documentation

- **Backend Setup:** [BACKEND_SETUP.md](backend/BACKEND_SETUP.md)
- **API Reference:** [API_DOCUMENTATION.md](backend/API_DOCUMENTATION.md)
- **Frontend README:** [frontend/README.md](frontend/README.md)

---

## 🚀 Deployment

### Backend Deployment (Heroku)
```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set JWT_SECRET=your_secret
heroku config:set MONGO_URI=your_mongodb_uri

# Deploy
git push heroku main
```

### Frontend Deployment (Vercel)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the ISC License - see the LICENSE file for details.

---

## 👨‍💻 Author

**Ashraf Hamed**
- GitHub: [@ashraf156](https://github.com/ashraf156)
- Repository: [Blog-App](https://github.com/ashraf156/Blog-App)

---

## 🐞 Issues & Support

Found a bug or have a feature request?
- Open an issue on [GitHub Issues](https://github.com/ashraf156/Blog-App/issues)
- Provide details about the problem or feature
- Include steps to reproduce if it's a bug

---

## 🎯 Roadmap

- [ ] Email verification
- [ ] Password reset functionality
- [ ] Advanced search and filtering
- [ ] Trending posts page
- [ ] User notifications
- [ ] Draft posts feature
- [ ] Post scheduling
- [ ] Analytics dashboard
- [ ] Social sharing buttons
- [ ] Dark mode support

---

## 📞 Quick Start Summary

```bash
# 1. Clone and install
git clone <repo>
cd Blog-App
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env with your values

# 3. Start development
npm run dev

# 4. Access the app
# Frontend: http://localhost:3000 (or Vite default)
# Backend: http://localhost:5000
# API Health: http://localhost:5000/api/health
```

---

**Happy blogging! 🎉**
