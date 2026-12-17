
import { Link } from "react-router-dom";
import "./Dashboard.css";

function RequesterDashboard() {
  return (
    <div className="dashboard-page">

      <nav className="navbar dashboard-navbar">
        <div className="container">
          <Link to="/" className="dashboard-brand">
            Local<span>Help</span>
          </Link>

          <div className="d-flex align-items-center gap-3">
            <span className="dashboard-user">Hello, Anand!</span>
            <Link to="/login" className="btn btn-outline-custom">
              Logout
            </Link>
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
              <h3>0</h3>
              <p>Total Tasks</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="dashboard-stat">
              <span>⏳</span>
              <h3>0</h3>
              <p>Active Tasks</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="dashboard-stat">
              <span>✓</span>
              <h3>0</h3>
              <p>Completed Tasks</p>
            </div>
          </div>

        </div>

        <div className="dashboard-section">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4>My Recent Tasks</h4>
            <Link to="/my-tasks">View All →</Link>
          </div>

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
        </div>

        {/* Quick Navigation */}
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
