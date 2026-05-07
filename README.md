# Blog App

A modern, full-stack blogging platform built with **React + Redux** for the frontend and **Express.js + MongoDB** for the backend. Users can create, edit, and share blog posts, interact with comments, and follow other users.

## 🌟 Features

### User Management
- ✅ User registration and login with JWT authentication
- ✅ User profiles with bio and avatar
- ✅ Follow/unfollow users
- ✅ View user profiles and their posts

### Blog Posts
- ✅ Create, read, update, and delete blog posts
- ✅ Rich content with title, description, and images
- ✅ Tag and categorize posts
- ✅ Like/unlike posts
- ✅ View count tracking
- ✅ Publish/draft status
- ✅ Pagination support

### Comments & Engagement
- ✅ Add comments to posts
- ✅ Reply to comments (nested comments)
- ✅ Edit and delete comments
- ✅ Like/unlike comments
- ✅ View comments with author details

### Performance & Security
- ✅ JWT-based authentication
- ✅ Password hashing with bcryptjs
- ✅ CORS enabled
- ✅ Input validation and error handling
- ✅ Protected routes requiring authentication
- ✅ Authorization checks (only authors can edit/delete)

---

## 📚 Project Structure

```
Blog App/
├── backend/
│   ├── config/
│   │   ├── db.js                 # MongoDB connection
│   │   └── cloudinary.js         # Image upload config
│   ├── controllers/
│   │   ├── userController.js     # User operations
│   │   ├── postController.js     # Post CRUD
│   │   └── commentController.js  # Comment CRUD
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
