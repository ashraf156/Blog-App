import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useParams,
} from "react-router-dom"
import { useAuth } from "./app/hooks"
import { Header } from "./components/Header"
import { Footer } from "./components/Footer"
import { Home } from "./components/Home"
import { Login } from "./components/Login"
import { Register } from "./components/Register"
import { CreatePost } from "./components/CreatePost"
import { PostDetail } from "./components/PostDetail"
import { EditPost } from "./components/EditPost"
import { Profile } from "./components/Profile"
import "./App.css"

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth()
  return user ? <>{children}</> : <Navigate to="/login" />
}

const PostDetailWrapper = () => {
  const { postId } = useParams<{ postId: string }>()
  return postId ? <PostDetail postId={postId} /> : <Navigate to="/" />
}

const ProfileWrapper = () => {
  const { userId } = useParams<{ userId: string }>()
  return userId ? <Profile userId={userId} /> : <Navigate to="/" />
}

const EditPostWrapper = () => {
  const { postId } = useParams<{ postId: string }>()
  return postId ? <EditPost postId={postId} /> : <Navigate to="/" />
}

export const App = () => {
  return (
    <Router>
      <div
        style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
      >
        <Header />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/create-post"
              element={
                <ProtectedRoute>
                  <CreatePost />
                </ProtectedRoute>
              }
            />
            <Route path="/post/:postId" element={<PostDetailWrapper />} />
            <Route path="/profile/:userId" element={<ProfileWrapper />} />
            <Route
              path="/edit-post/:postId"
              element={
                <ProtectedRoute>
                  <EditPostWrapper />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}
