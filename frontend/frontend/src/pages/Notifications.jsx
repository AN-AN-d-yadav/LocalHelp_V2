
import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./Notifications.css";

function Notifications() {
  return (
    <div className="dashboard-page">

      <nav className="navbar dashboard-navbar">
        <div className="container">
          <Link to="/" className="dashboard-brand">
            Local<span>Help</span>
          </Link>

          <Link to="/requester/dashboard" className="back-home">
            ← Dashboard
          </Link>
        </div>
      </nav>

      <div className="container py-5">

        <div className="notifications-heading">
          <span className="section-tag">STAY UPDATED</span>
          <h2>Notifications</h2>
          <p>Important updates about your tasks and neighbourhood activity.</p>
        </div>

        <div className="notifications-container">

          <div className="notifications-toolbar">
            <h5>Recent Notifications</h5>
            <button className="notification-mark-read">
              Mark all as read
            </button>
          </div>

          <div className="notifications-empty text-center">
            <div className="empty-icon">🔔</div>
            <h5>You're all caught up!</h5>
            <p>
              You don't have any notifications right now.
              We'll let you know when something important happens.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Notifications;
