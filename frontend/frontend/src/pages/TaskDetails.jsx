
import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./TaskDetails.css";

function TaskDetails() {
  return (
    <div className="dashboard-page">

      <nav className="navbar dashboard-navbar">
        <div className="container">
          <Link to="/" className="dashboard-brand">
            Local<span>Help</span>
          </Link>

          <Link to="/available-tasks" className="back-home">
            ← Back to Tasks
          </Link>
        </div>
      </nav>

      <div className="container py-5">

        <div className="task-details-container">

          <div className="task-details-header">
            <span className="section-tag">TASK DETAILS</span>
            <span className="task-status-badge">OPEN</span>
          </div>

          <h2>Need help with daily groceries</h2>

          <p className="task-posted-date">
            Posted recently · Daily Errands
          </p>

          <div className="task-budget-box">
            <span>Offered Budget</span>
            <h3>₹300</h3>
          </div>

          <div className="task-info-block">
            <h5>Description</h5>
            <p>
              I need someone to help me purchase groceries from
              a nearby store and deliver them to my home.
              The shopping list will be shared after confirmation.
            </p>
          </div>

          <div className="task-info-block">
            <h5>Task Information</h5>

            <div className="task-info-row">
              <span>Category</span>
              <strong>Daily Errands</strong>
            </div>

            <div className="task-info-row">
              <span>Location</span>
              <strong>Nearby</strong>
            </div>

            <div className="task-info-row">
              <span>Posted by</span>
              <strong>LocalHelp User</strong>
            </div>
          </div>

          <div className="task-details-actions">
            <button className="btn btn-primary-custom">
              Accept Task
            </button>

            <Link to="/available-tasks" className="btn btn-outline-custom">
              Go Back
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default TaskDetails;
