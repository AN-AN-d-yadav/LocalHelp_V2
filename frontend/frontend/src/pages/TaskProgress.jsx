
import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./TaskProgress.css";

function TaskProgress() {
  return (
    <div className="dashboard-page">

      <nav className="navbar dashboard-navbar">
        <div className="container">
          <Link to="/" className="dashboard-brand">
            Local<span>Help</span>
          </Link>

          <Link to="/my-tasks" className="back-home">
            ← My Tasks
          </Link>
        </div>
      </nav>

      <div className="container py-5">

        <div className="progress-heading">
          <span className="section-tag">TASK TRACKING</span>
          <h2>Task Progress</h2>
          <p>Keep track of your task from start to completion.</p>
        </div>

        <div className="progress-container">

          <div className="progress-task-info">
            <span className="task-status-badge">IN PROGRESS</span>
            <h4>Task Title</h4>
            <p>Task ID: #LH-001</p>
          </div>

          <div className="progress-timeline">

            <div className="progress-step completed">
              <div className="progress-dot">✓</div>
              <div>
                <h6>Task Created</h6>
                <p>Your task has been successfully posted.</p>
              </div>
            </div>

            <div className="progress-step completed">
              <div className="progress-dot">✓</div>
              <div>
                <h6>Helper Accepted</h6>
                <p>A helper has accepted your task.</p>
              </div>
            </div>

            <div className="progress-step active">
              <div className="progress-dot">3</div>
              <div>
                <h6>Task In Progress</h6>
                <p>Your helper is working on the task.</p>
              </div>
            </div>

            <div className="progress-step">
              <div className="progress-dot">4</div>
              <div>
                <h6>Completion Verification</h6>
                <p>Verify the completion using your OTP.</p>
              </div>
            </div>

            <div className="progress-step">
              <div className="progress-dot">5</div>
              <div>
                <h6>Task Completed</h6>
                <p>Your task will be marked as completed.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default TaskProgress;
