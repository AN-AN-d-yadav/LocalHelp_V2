
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate,useLocation } from "react-router-dom";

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



// Checks authentication whenever the route changes
function ProtectedRoute({ children, allowedRoles }) {
  const location = useLocation();

  const accessToken = localStorage.getItem("accessToken");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  // No valid session: redirect to Login
  if (!accessToken || !user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // User does not have permission for this route
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Unauthorized />;
  }
  console.log("ProtectedRoute checked:", window.location.pathname);
  return children;
}

// Prevents logged-in users from visiting Login and Register pages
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

  // Handles pages restored from the browser's back-forward cache
useEffect(() => {
  function handlePageShow(event) {
    // Detect when browser restores a page from its back-forward cache
    if (event.persisted) {
      const accessToken = localStorage.getItem("accessToken");

      // If the user has logged out, reload the page
      if (!accessToken) {
        window.location.reload();
      }
    }
  }

  window.addEventListener("pageshow", handlePageShow);

  // Clean up the event listener when App unmounts
  return () => {
    window.removeEventListener("pageshow", handlePageShow);
  };
}, []);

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

        {/* Redirect unknown URLs to the Landing page */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
