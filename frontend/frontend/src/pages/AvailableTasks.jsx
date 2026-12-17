
import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./AvailableTasks.css";

function AvailableTasks() {
  return (
    <div className="dashboard-page">

      <nav className="navbar dashboard-navbar">
        <div className="container">
          <Link to="/" className="dashboard-brand">
            Local<span>Help</span>
          </Link>

          <Link to="/helper/dashboard" className="back-home">
            ← Dashboard
          </Link>
        </div>
      </nav>

      <div className="container py-5">

        <div className="available-heading">
          <span className="section-tag">HELP YOUR NEIGHBOURS</span>
          <h2>Tasks near you</h2>
          <p>Discover opportunities to make a difference in your locality.</p>
        </div>

        <div className="available-filters">
          <input
            type="text"
            className="form-control auth-input"
            placeholder="Search tasks..."
          />

          <select className="form-select auth-input">
            <option value="">All Categories</option>
            <option value="DAILY_ERRANDS">Daily Errands</option>
            <option value="HOME_HELP">Home Help</option>
            <option value="MOVING_DELIVERY">Moving & Delivery</option>
            <option value="EVERYDAY_SUPPORT">Everyday Support</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        <div className="available-empty-state text-center">
          <div className="empty-icon">🔍</div>
          <h5>No tasks available right now</h5>
          <p>
            There are no open tasks nearby at the moment.
            Check back later for new opportunities.
          </p>
          <Link to="/helper/dashboard" className="btn btn-outline-custom">
            Back to Dashboard
          </Link>
        </div>

      </div>
    </div>
  );
}

export default AvailableTasks;
