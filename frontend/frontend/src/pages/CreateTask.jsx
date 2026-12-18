
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";
import "./Dashboard.css";
import "./CreateTask.css";

function CreateTask() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    price: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;

    setError("");

    const title = formData.title.trim();
    const description = formData.description.trim();
    const price = Number(formData.price);

    // Validate task details before sending the API request.
    if (title.length < 5) {
      setError("Task title must contain at least 5 characters.");
      return;
    }

    if (description.length < 10) {
      setError("Description must contain at least 10 characters.");
      return;
    }

    if (!formData.category) {
      setError("Please select a task category.");
      return;
    }

    if (!formData.price || !Number.isFinite(price) || price <= 0) {
      setError("Please enter a valid budget greater than zero.");
      return;
    }

    setLoading(true);

    try {
      const response = await apiFetch("/tasks/create/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          description,
          category: formData.category,
          price
        })
      });

      const data = await response.json();

      if (!response.ok) {
        const errorMessage = Object.values(data).flat().join(" ");
        throw new Error(errorMessage || "Unable to create task.");
      }

      alert("Task posted successfully!");
      navigate("/my-tasks");

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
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
        <div className="create-task-container">

          <div className="create-task-heading">
            <span className="section-tag">ASK YOUR NEIGHBOURS</span>
            <h2>What do you need help with?</h2>
            <p>Share the details and let nearby helpers lend a hand.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="mb-4">
              <label className="form-label">Task Title</label>
              <input
                type="text"
                name="title"
                className="form-control auth-input"
                placeholder="e.g. Need help moving furniture"
                value={formData.title}
                onChange={handleChange}
                required
                minLength="5"
              />
            </div>

            <div className="mb-4">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                className="form-control auth-input"
                rows="4"
                placeholder="Describe what you need help with..."
                value={formData.description}
                onChange={handleChange}
                required
                minLength="10"
              ></textarea>
            </div>

            <div className="mb-4">
              <label className="form-label">Category</label>
              <select
                name="category"
                className="form-select auth-input"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select a category</option>
                <option value="DAILY_ERRANDS">Daily Errands</option>
                <option value="HOME_HELP">Home Help</option>
                <option value="MOVING_DELIVERY">Moving & Delivery</option>
                <option value="EVERYDAY_SUPPORT">Everyday Support</option>
                <option value="OTHER">Other</option>
                <option value="1">General</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="form-label">Your Budget (₹)</label>
              <input
                type="number"
                name="price"
                className="form-control auth-input"
                placeholder="Enter your budget"
                min="1"
                step="1"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="task-location-note">
              <span>📍</span>
              <div>
                <strong>Location</strong>
                <p>Your location will be used to find nearby helpers.</p>
              </div>
            </div>

            {error && (
              <div className="alert alert-danger mt-3">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary-custom w-100 mt-4"
              disabled={loading}
            >
              {loading ? "Posting Task..." : "Post Task →"}
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default CreateTask;
