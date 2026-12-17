
import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./HelperMyTasks.css";

function HelperMyTasks() {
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

        <div className="helper-tasks-heading">
          <span className="section-tag">YOUR CONTRIBUTION</span>
          <h2>My Accepted Tasks</h2>
          <p>Keep track of the tasks you've taken up in your neighbourhood.</p>
        </div>

        <div className="helper-tasks-toolbar">
          <div>
            <h5>Tasks you're helping with</h5>
            <p>Track your ongoing and completed tasks.</p>
          </div>

          <Link to="/available-tasks" className="btn btn-primary-custom">
            Find Tasks
          </Link>
        </div>

        <div className="helper-tasks-empty text-center">
          <div className="empty-icon">🤝</div>
          <h5>No accepted tasks yet</h5>
          <p>
            When you accept a task, it will appear here.
            Explore available tasks and start helping your neighbours.
          </p>

          <Link to="/available-tasks" className="btn btn-primary-custom">
            Explore Available Tasks
          </Link>
        </div>

      </div>
    </div>
  );
}

export default HelperMyTasks;
