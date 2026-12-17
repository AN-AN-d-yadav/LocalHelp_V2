
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./Dashboard.css";
import "./TaskProgress.css";

function TaskProgress() {
  const { id } = useParams();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requesting, setRequesting] = useState(false);

  useEffect(() => {
    async function fetchTask() {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/tasks/my-accepted-tasks/",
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
          throw new Error("Task not found.");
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

  async function handleRequestCompletion() {
    setRequesting(true);
    setError("");

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/tasks/request-completion/${id}/`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to request completion.");
      }

      setTask({
        ...task,
        task_status: "COMPLETION_PENDING"
      });

      alert("Completion requested successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setRequesting(false);
    }
  }

  if (loading) {
    return <div className="dashboard-page text-center py-5">Loading task...</div>;
  }

  if (error && !task) {
    return (
      <div className="dashboard-page text-center py-5">
        <div className="alert alert-danger">{error}</div>
        <Link to="/helper/my-tasks" className="btn btn-outline-custom">
          Back to My Tasks
        </Link>
      </div>
    );
  }

  const status = task.task_status;

  return (
    <div className="dashboard-page">
      <nav className="navbar dashboard-navbar">
        <div className="container">
          <Link to="/" className="dashboard-brand">
            Local<span>Help</span>
          </Link>

          <Link to="/helper/my-tasks" className="back-home">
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
            <span className="task-status-badge">{status}</span>
            <h4>{task.title}</h4>
            <p>Task ID: #{task.id}</p>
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
                <p>You have accepted this task.</p>
              </div>
            </div>

            <div className={`progress-step ${status === "ACCEPTED" ? "active" : "completed"}`}>
              <div className="progress-dot">
                {status === "ACCEPTED" ? "3" : "✓"}
              </div>
              <div>
                <h6>Task In Progress</h6>
                <p>You are working on this task.</p>
              </div>
            </div>

            <div className={`progress-step ${status === "COMPLETION_PENDING" ? "active" : ""}`}>
              <div className="progress-dot">
                {status === "COMPLETION_PENDING" ? "4" : "5"}
              </div>
              <div>
                <h6>Completion Verification</h6>
                <p>Requester needs to verify completion using OTP.</p>
              </div>
            </div>

            <div className={`progress-step ${status === "COMPLETED" ? "completed" : ""}`}>
              <div className="progress-dot">
                {status === "COMPLETED" ? "✓" : "5"}
              </div>
              <div>
                <h6>Task Completed</h6>
                <p>Your task will be marked as completed.</p>
              </div>
            </div>
          </div>

          {error && <div className="alert alert-danger">{error}</div>}

          {status === "ACCEPTED" && (
            <button
              className="btn btn-primary-custom mt-4"
              onClick={handleRequestCompletion}
              disabled={requesting}
            >
              {requesting ? "Requesting..." : "Mark Task as Completed"}
            </button>
          )}

          {status === "COMPLETION_PENDING" && (
            <div className="alert alert-info mt-4">
              Completion requested. Waiting for requester verification.
            </div>
          )}

          {status === "COMPLETED" && (
            <div className="alert alert-success mt-4">
              This task has been completed successfully!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TaskProgress;
