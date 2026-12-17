
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./HelperMyTasks.css";

function HelperMyTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem("accessToken");

        const response = await fetch(
          "http://127.0.0.1:8000/api/tasks/my-accepted-tasks/",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to fetch tasks");
        }

        setTasks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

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

        {loading && <p className="text-center">Loading your tasks...</p>}

        {error && <p className="text-danger text-center">{error}</p>}

        {!loading && !error && tasks.length === 0 && (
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
        )}

        {!loading && !error && tasks.length > 0 && (
          <div className="row g-4">
            {tasks.map((task) => (
              <div className="col-md-6 col-lg-4" key={task.id}>
                <div className="card h-100 p-3">
                  <h5>{task.title}</h5>
                  <p>{task.description}</p>
                  <p><strong>Price:</strong> ₹{task.price}</p>
                  <p>
                    <strong>Status:</strong> {task.task_status}
                  </p>

                  <Link
                    to={`/tasks/${task.id}/progress`}
                    className="btn btn-primary-custom mt-auto"
                  >
                    View Progress
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HelperMyTasks;
