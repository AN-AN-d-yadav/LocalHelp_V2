
import { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { apiFetch } from "../services/api";
import "./Dashboard.css";

function HelperDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const [availableTasks, setAvailableTasks] = useState([]);
  const [acceptedTasks, setAcceptedTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const [availableResponse, acceptedResponse] = await Promise.all([
          apiFetch("/tasks/available/"),
          apiFetch("/tasks/my-accepted-tasks/")
        ]);

        const availableData = await availableResponse.json();
        const acceptedData = await acceptedResponse.json();

        if (!availableResponse.ok) {
          throw new Error(
            availableData.error || "Unable to fetch available tasks."
          );
        }

        if (!acceptedResponse.ok) {
          throw new Error(
            acceptedData.error || "Unable to fetch accepted tasks."
          );
        }

        setAvailableTasks(availableData);
        setAcceptedTasks(acceptedData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  const completedTasks = acceptedTasks.filter(
    (task) => task.task_status === "COMPLETED"
  ).length;

  const recentAvailableTasks = availableTasks.slice(0, 3);
  const recentAcceptedTasks = acceptedTasks.slice(0, 3);

  // Context logout clears authentication data and updates shared state.
  // replace prevents reopening the Dashboard through browser history.
  function handleLogout() {
    logout();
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
              Hello, {user?.username || "Helper"}!
            </span>

            <button
              onClick={handleLogout}
              className="btn btn-outline-custom"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container py-5">

        <div className="dashboard-welcome">
          <div>
            <span className="section-tag">HELPER DASHBOARD</span>
            <h2>Make a difference today!</h2>
            <p>Find people nearby who could use a helping hand.</p>
          </div>

          <Link to="/available-tasks" className="btn btn-primary-custom">
            Find Tasks
          </Link>
        </div>

        <div className="row g-4 my-4">

          <div className="col-md-4">
            <div className="dashboard-stat">
              <span>🔍</span>
              <h3>{loading ? "..." : availableTasks.length}</h3>
              <p>Available Tasks</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="dashboard-stat">
              <span>🤝</span>
              <h3>{loading ? "..." : acceptedTasks.length}</h3>
              <p>Accepted Tasks</p>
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

        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        <div className="dashboard-section">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4>Available Near You</h4>
            <Link to="/available-tasks">View All →</Link>
          </div>

          {loading && (
            <p className="text-center">Loading available tasks...</p>
          )}

          {!loading && !error && availableTasks.length === 0 && (
            <div className="empty-state text-center">
              <div className="empty-icon">🔍</div>
              <h5>No available tasks right now</h5>
              <p>
                New tasks from your neighbourhood will appear here.
                Check back soon!
              </p>
            </div>
          )}

          {!loading && !error && availableTasks.length > 0 && (
            <div className="row g-4">
              {recentAvailableTasks.map((task) => (
                <div className="col-md-6 col-lg-4" key={task.id}>
                  <div className="card h-100 p-3">
                    <div className="card-body">
                      <h5 className="card-title">{task.title}</h5>

                      <p className="card-text">{task.description}</p>

                      <p>
                        <strong>Budget:</strong> ₹{task.price}
                      </p>

                      <Link
                        to={`/tasks/${task.id}`}
                        className="btn btn-primary-custom mt-2"
                      >
                        View Task
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dashboard-section">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4>My Accepted Tasks</h4>
            <Link to="/helper/my-tasks">View All →</Link>
          </div>

          {loading && (
            <p className="text-center">Loading accepted tasks...</p>
          )}

          {!loading && !error && acceptedTasks.length === 0 && (
            <div className="empty-state text-center">
              <div className="empty-icon">🤝</div>
              <h5>No accepted tasks yet</h5>
              <p>
                Tasks you accept will appear here.
                Start helping your neighbourhood!
              </p>
            </div>
          )}

          {!loading && !error && acceptedTasks.length > 0 && (
            <div className="row g-4">
              {recentAcceptedTasks.map((task) => (
                <div className="col-md-6 col-lg-4" key={task.id}>
                  <div className="card h-100 p-3">
                    <div className="card-body">
                      <h5 className="card-title">{task.title}</h5>

                      <p className="card-text">{task.description}</p>

                      <p>
                        <strong>Budget:</strong> ₹{task.price}
                      </p>

                      <p>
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
              <Link to="/chat" className="dashboard-stat text-decoration-none">
                <span>💬</span>
                <h5>Messages</h5>
                <p>Chat with requesters</p>
              </Link>
            </div>

            <div className="col-md-4 col-sm-6">
              <Link to="/notifications" className="dashboard-stat text-decoration-none">
                <span>🔔</span>
                <h5>Notifications</h5>
                <p>Stay updated on tasks</p>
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
                <h5>My Reviews</h5>
                <p>Check your ratings</p>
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

export default HelperDashboard;
