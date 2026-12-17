
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CancelTaskModal from "../components/CancelTaskModal";
import "./Dashboard.css";
import "./MyTasks.css";

function MyTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedTask, setSelectedTask] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  async function fetchTasks() {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/tasks/my-tasks/",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to fetch tasks.");
      }

      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  async function handleCancel(reason) {
    setCancelling(true);
    setError("");

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/tasks/cancel/${selectedTask.id}/`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            cancel_reason: reason
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to cancel task.");
      }

      setSelectedTask(null);
      await fetchTasks();

      alert("Task cancelled successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setCancelling(false);
    }
  }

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

        {loading && (
          <p className="text-center">Loading your tasks...</p>
        )}

        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        {!loading && !error && tasks.length === 0 && (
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
        )}

        {!loading && !error && tasks.length > 0 && (
          <div className="row g-4">
            {tasks.map((task) => (
              <div className="col-md-6 col-lg-4" key={task.id}>
                <div className="card h-100 p-3">
                  <div className="card-body">
                    <h5 className="card-title">{task.title}</h5>

                    <p className="card-text">{task.description}</p>

                    <p className="mb-2">
                      <strong>Budget:</strong> ₹{task.price}
                    </p>

                    <p className="mb-0">
                      <strong>Status:</strong> {task.task_status}
                    </p>

                    {task.task_status === "COMPLETION_PENDING" && (
                      <Link
                        to={`/verify-otp/${task.id}`}
                        className="btn btn-primary-custom mt-3"
                      >
                        Verify Completion
                      </Link>
                    )}

                    {["OPEN", "ACCEPTED"].includes(task.task_status) && (
                      <button
                        className="btn btn-outline-danger mt-3"
                        onClick={() => setSelectedTask(task)}
                        disabled={cancelling}
                      >
                        Cancel Task
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedTask && (
        <CancelTaskModal
          onClose={() => setSelectedTask(null)}
          onConfirm={handleCancel}
        />
      )}
    </div>
  );
}

export default MyTasks;
