
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./Dashboard.css";
import "./TaskDetails.css";

function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [accepting, setAccepting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTask() {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/tasks/available/",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to fetch task.");
        }

        const selectedTask = data.find(
          (item) => String(item.id) === id
        );

        if (!selectedTask) {
          throw new Error("Task not found or no longer available.");
        }

        setTask(selectedTask);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTask();
  }, [id]);

  async function handleAccept() {
    setError("");
    setAccepting(true);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/tasks/accept/${id}/`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to accept task.");
      }

      alert("Task accepted successfully!");
      navigate("/helper/my-tasks");

    } catch (err) {
      setError(err.message);
    } finally {
      setAccepting(false);
    }
  }

  if (loading) {
    return <div className="dashboard-page text-center py-5">Loading task...</div>;
  }

  if (error && !task) {
    return (
      <div className="dashboard-page text-center py-5">
        <div className="alert alert-danger">{error}</div>
        <Link to="/available-tasks" className="btn btn-outline-custom">
          Back to Tasks
        </Link>
      </div>
    );
  }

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
            <span className="task-status-badge">
              {task.task_status}
            </span>
          </div>

          <h2>{task.title}</h2>

          <p className="task-posted-date">
            Task ID: {task.id}
          </p>

          <div className="task-budget-box">
            <span>Offered Budget</span>
            <h3>₹{task.price}</h3>
          </div>

          <div className="task-info-block">
            <h5>Description</h5>
            <p>{task.description}</p>
          </div>

          <div className="task-info-block">
            <h5>Task Information</h5>

            <div className="task-info-row">
              <span>Category ID</span>
              <strong>{task.category}</strong>
            </div>

            <div className="task-info-row">
              <span>Status</span>
              <strong>{task.task_status}</strong>
            </div>
          </div>

          {error && (
            <div className="alert alert-danger">{error}</div>
          )}

          <div className="task-details-actions">
            <button
              type="button"
              className="btn btn-primary-custom"
              onClick={handleAccept}
              disabled={accepting}
            >
              {accepting ? "Accepting..." : "Accept Task"}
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
