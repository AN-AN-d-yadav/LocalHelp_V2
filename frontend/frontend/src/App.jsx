
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RequesterDashboard from "./pages/RequesterDashboard";
import HelperDashboard from "./pages/HelperDashboard";
import CreateTask from "./pages/CreateTask";
import AvailableTasks from "./pages/AvailableTasks";
import MyTasks from "./pages/MyTasks";
import HelperMyTasks from "./pages/HelperMyTasks";
import TaskDetails from "./pages/TaskDetails";
import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";
import Chat from "./pages/Chat";
import Reviews from "./pages/Reviews";
import HelpSupport from "./pages/HelpSupport";
import TaskProgress from "./pages/TaskProgress";
import VerifyOTP from "./pages/VerifyOTP";
import Payment from "./pages/Payment";
import Unauthorized from "./pages/Unauthorized";

// Protected Routes
function ProtectedRoute({ children, allowedRoles }) {
  const accessToken = localStorage.getItem("accessToken");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!accessToken || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Unauthorized />;
  }

  return children;
}

// Authentication Routes
function AuthRoute({ children }) {
  const accessToken = localStorage.getItem("accessToken");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (accessToken && user) {
    return (
      <Navigate
        to={
          user.role === "REQUESTER"
            ? "/requester/dashboard"
            : "/helper/dashboard"
        }
        replace
      />
    );
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Landing />} />

        <Route
          path="/login"
          element={
            <AuthRoute>
              <Login />
            </AuthRoute>
          }
        />

        <Route
          path="/register"
          element={
            <AuthRoute>
              <Register />
            </AuthRoute>
          }
        />

        {/* Requester Routes */}
        <Route
          path="/requester/dashboard"
          element={
            <ProtectedRoute allowedRoles={["REQUESTER"]}>
              <RequesterDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tasks/create"
          element={
            <ProtectedRoute allowedRoles={["REQUESTER"]}>
              <CreateTask />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-tasks"
          element={
            <ProtectedRoute allowedRoles={["REQUESTER"]}>
              <MyTasks />
            </ProtectedRoute>
          }
        />

        <Route
          path="/verify-otp/:id"
          element={
            <ProtectedRoute allowedRoles={["REQUESTER"]}>
              <VerifyOTP />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payment/:id"
          element={
            <ProtectedRoute allowedRoles={["REQUESTER"]}>
              <Payment />
            </ProtectedRoute>
          }
        />

        {/* Helper Routes */}
        <Route
          path="/helper/dashboard"
          element={
            <ProtectedRoute allowedRoles={["HELPER"]}>
              <HelperDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/available-tasks"
          element={
            <ProtectedRoute allowedRoles={["HELPER"]}>
              <AvailableTasks />
            </ProtectedRoute>
          }
        />

        <Route
          path="/helper/my-tasks"
          element={
            <ProtectedRoute allowedRoles={["HELPER"]}>
              <HelperMyTasks />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tasks/:id"
          element={
            <ProtectedRoute allowedRoles={["HELPER"]}>
              <TaskDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tasks/:id/progress"
          element={
            <ProtectedRoute allowedRoles={["HELPER"]}>
              <TaskProgress />
            </ProtectedRoute>
          }
        />

        {/* Routes accessible by both roles */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reviews"
          element={
            <ProtectedRoute>
              <Reviews />
            </ProtectedRoute>
          }
        />

        <Route
          path="/help"
          element={
            <ProtectedRoute>
              <HelpSupport />
            </ProtectedRoute>
          }
        />

        {/* Unknown Routes */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
