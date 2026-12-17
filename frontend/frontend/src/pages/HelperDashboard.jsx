
import { Link } from "react-router-dom";
import "./Dashboard.css";

function HelperDashboard() {
  return (
    <div className="dashboard-page">

      <nav className="navbar dashboard-navbar">
        <div className="container">
          <Link to="/" className="dashboard-brand">
            Local<span>Help</span>
          </Link>

          <div className="d-flex align-items-center gap-3">
            <span className="dashboard-user">Hello, Helper!</span>
            <Link to="/login" className="btn btn-outline-custom">
              Logout
            </Link>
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
              <h3>0</h3>
              <p>Available Tasks</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="dashboard-stat">
              <span>🤝</span>
              <h3>0</h3>
              <p>Accepted Tasks</p>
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
            <h4>Available Near You</h4>
            <Link to="/available-tasks">View All →</Link>
          </div>

          <div className="empty-state text-center">
            <div className="empty-icon">🔍</div>
            <h5>No available tasks right now</h5>
            <p>
              New tasks from your neighbourhood will appear here.
              Check back soon!
            </p>
          </div>
        </div>

        <div className="dashboard-section">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4>My Accepted Tasks</h4>
            <Link to="/helper/my-tasks">View All →</Link>
          </div>

          <div className="empty-state text-center">
            <div className="empty-icon">🤝</div>
            <h5>No accepted tasks yet</h5>
            <p>
              Tasks you accept will appear here.
              Start helping your neighbourhood!
            </p>
          </div>
        </div>

        {/* Quick Access */}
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
