
import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./MyTasks.css";

function MyTasks() {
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

        <div className="my-tasks-heading">
          <span className="section-tag">YOUR ACTIVITY</span>
          <h2>My Tasks</h2>
          <p>Keep track of the help you've requested from your neighbourhood.</p>
        </div>

        <div className="my-tasks-toolbar">
          <div>
            <h5>All your tasks</h5>
            <p>Manage and track your posted tasks.</p>
          </div>

          <Link to="/tasks/create" className="btn btn-primary-custom">
            + Post a Task
          </Link>
        </div>

        <div className="my-tasks-empty text-center">
          <div className="empty-icon">📋</div>
          <h5>You haven't posted any tasks</h5>
          <p>
            Your posted tasks will appear here.
            Create your first task and get help from nearby people.
          </p>

          <Link to="/tasks/create" className="btn btn-primary-custom">
            Create Your First Task
          </Link>
        </div>

      </div>
    </div>
  );
}

export default MyTasks;
