
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./AvailableTasks.css";

function AvailableTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    async function fetchTasks() {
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
          throw new Error(data.error || "Unable to fetch available tasks.");
        }

        setTasks(data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "" || String(task.category) === category;

    return matchesSearch && matchesCategory;
  });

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
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="form-select auth-input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="1">General</option>
          </select>
        </div>

        {loading && (
          <p className="text-center">Loading available tasks...</p>
        )}

        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        {!loading && !error && filteredTasks.length === 0 && (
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
        )}

        {!loading && !error && filteredTasks.length > 0 && (
          <div className="row g-4">
            {filteredTasks.map((task) => (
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

                    <Link
                      to={`/tasks/${task.id}`}
                      className="btn btn-primary-custom mt-3"
                    >
                      View Task
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default AvailableTasks;
