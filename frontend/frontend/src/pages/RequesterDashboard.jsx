
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";
import "./Dashboard.css";

function RequesterDashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    async function fetchTasks() {
      try {
        const response = await apiFetch("/tasks/my-tasks/");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to fetch tasks.");
        }

        setTasks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);

  const totalTasks = tasks.length;

  const activeTasks = tasks.filter((task) =>
    ["OPEN", "ACCEPTED", "COMPLETION_PENDING"].includes(task.task_status)
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.task_status === "COMPLETED"
  ).length;

  const recentTasks = tasks.slice(0, 3);

  // Clear authentication data and replace the current history entry with Login.
  // This prevents the Dashboard from reopening through the browser's Back button.
  function handleLogout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  }

  return (
    <div className="dashboard-page">

      <nav className="navbar dashboard-navbar">
        <div className="container">
          <Link to="/" className="dashboard-brand">
            Local<span>Help</span>
          </Link>

          <div className="d-flex align-items-center gap-3">
            <span className="dashboard-user">
              Hello, {user?.username || "User"}!
            </span>

            <button onClick={handleLogout} className="btn btn-outline-custom">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container py-5">

        <div className="dashboard-welcome">
          <div>
            <span className="section-tag">REQUESTER DASHBOARD</span>
            <h2>Welcome back!</h2>
            <p>What can we help you get done today?</p>
          </div>

          <Link to="/tasks/create" className="btn btn-primary-custom">
            + Post a Task
          </Link>
        </div>

        <div className="row g-4 my-4">

          <div className="col-md-4">
            <div className="dashboard-stat">
              <span>📋</span>
              <h3>{loading ? "..." : totalTasks}</h3>
              <p>Total Tasks</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="dashboard-stat">
              <span>⏳</span>
              <h3>{loading ? "..." : activeTasks}</h3>
              <p>Active Tasks</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="dashboard-stat">
              <span>✓</span>
              <h3>{loading ? "..." : completedTasks}</h3>
              <p>Completed Tasks</p>
            </div>
          </div>

        </div>

        <div className="dashboard-section">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4>My Recent Tasks</h4>
            <Link to="/my-tasks">View All →</Link>
          </div>

          {loading && (
            <p className="text-center">Loading your tasks...</p>
          )}

          {error && (
            <div className="alert alert-danger">{error}</div>
          )}

          {!loading && !error && tasks.length === 0 && (
            <div className="empty-state text-center">
              <div className="empty-icon">📝</div>
              <h5>No tasks yet</h5>
              <p>
                You haven't posted any tasks. Start by telling
                your neighbourhood what you need help with.
              </p>
              <Link to="/tasks/create" className="btn btn-primary-custom">
                Post Your First Task
              </Link>
            </div>
          )}

          {!loading && !error && tasks.length > 0 && (
            <div className="row g-4">
              {recentTasks.map((task) => (
                <div className="col-md-6 col-lg-4" key={task.id}>
                  <div className="card h-100 p-3">
                    <div className="card-body">
                      <h5 className="card-title">{task.title}</h5>
                      <p className="card-text">{task.description}</p>
                      <p className="mb-2">
                        <strong>Budget:</strong> ₹{task.price}
                      </p>
                      <p className="mb-0">
                        <strong>Status:</strong> {task.task_status}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dashboard-section mt-4">
          <h4 className="mb-4">Quick Access</h4>

          <div className="row g-3">

            <div className="col-md-4 col-sm-6">
              <Link to="/notifications" className="dashboard-stat text-decoration-none">
                <span>🔔</span>
                <h5>Notifications</h5>
                <p>Stay updated on your tasks</p>
              </Link>
            </div>

            <div className="col-md-4 col-sm-6">
              <Link to="/chat" className="dashboard-stat text-decoration-none">
                <span>💬</span>
                <h5>Messages</h5>
                <p>Chat with your helpers</p>
              </Link>
            </div>

            <div className="col-md-4 col-sm-6">
              <Link to="/profile" className="dashboard-stat text-decoration-none">
                <span>👤</span>
                <h5>My Profile</h5>
                <p>Manage your account</p>
              </Link>
            </div>

            <div className="col-md-4 col-sm-6">
              <Link to="/reviews" className="dashboard-stat text-decoration-none">
                <span>⭐</span>
                <h5>Reviews</h5>
                <p>View community feedback</p>
              </Link>
            </div>

            <div className="col-md-4 col-sm-6">
              <Link to="/help" className="dashboard-stat text-decoration-none">
                <span>❓</span>
                <h5>Help & Support</h5>
                <p>Get assistance</p>
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default RequesterDashboard;
