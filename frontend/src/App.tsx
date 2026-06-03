import { Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";

import Dashboard from "./pages/dashboard/Dashboard";

import Resources from "./pages/resources/Resources";

import MyBookings from "./pages/bookings/MyBookings";

import AdminDashboard from "./pages/admin/AdminDashboard";

import { Navigate } from "react-router-dom";

import ProtectedRoute from "./routes/ProtectedRoute";

import Register from "./pages/auth/Register";

import BookResource from "./pages/bookings/BookResource";

import ForgotPassword from "./pages/auth/ForgotPassword";

import CreateResource from "./pages/admin/CreateResource";

const token = localStorage.getItem("token");

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={token ? <Navigate to="/dashboard" /> : <Login />}
      />

      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/resources"
        element={
          <ProtectedRoute>
            <Resources />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-bookings"
        element={
          <ProtectedRoute>
            <MyBookings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/book-resource/:id"
        element={
          <ProtectedRoute>
            <BookResource />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute adminOnly={true}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route
        path="/create-resource"
        element={
          <ProtectedRoute>
            <CreateResource />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
