import { createBrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import NavbarComponent from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AuthProvider>
        <div className="full-height">
          <NavbarComponent />
          <div className="main-content">
            <Home />
          </div>
        </div>
      </AuthProvider>
    ),
  },
  {
    path: "/login",
    element: (
      <AuthProvider>
        <div className="full-height">
          <NavbarComponent />
          <div className="main-content">
            <Login />
          </div>
        </div>
      </AuthProvider>
    ),
  },
  {
    path: "/register",
    element: (
      <AuthProvider>
        <div className="full-height">
          <NavbarComponent />
          <div className="main-content">
            <Register />
          </div>
        </div>
      </AuthProvider>
    ),
  },
  {
    path: "/dashboard",
    element: (
      <AuthProvider>
        <div className="full-height">
          <NavbarComponent />
          <div className="main-content">
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          </div>
        </div>
      </AuthProvider>
    ),
  },
  {
    path: "/admin",
    element: (
      <AuthProvider>
        <div className="full-height">
          <NavbarComponent />
          <div className="main-content">
            <ProtectedRoute adminOnly={true}>
              <AdminDashboard />
            </ProtectedRoute>
          </div>
        </div>
      </AuthProvider>
    ),
  },
]);

export default router;
