
import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./CreateTask.css";

function CreateTask() {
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

          <form>

            <div className="mb-4">
              <label className="form-label">Task Title</label>
              <input
                type="text"
                className="form-control auth-input"
                placeholder="e.g. Need help moving furniture"
              />
            </div>

            <div className="mb-4">
              <label className="form-label">Description</label>
              <textarea
                className="form-control auth-input"
                rows="4"
                placeholder="Describe what you need help with..."
              ></textarea>
            </div>

            <div className="mb-4">
              <label className="form-label">Category</label>
              <select className="form-select auth-input">
                <option value="">Select a category</option>
                <option value="DAILY_ERRANDS">Daily Errands</option>
                <option value="HOME_HELP">Home Help</option>
                <option value="MOVING_DELIVERY">Moving & Delivery</option>
                <option value="EVERYDAY_SUPPORT">Everyday Support</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="form-label">Your Budget (₹)</label>
              <input
                type="number"
                className="form-control auth-input"
                placeholder="Enter your budget"
                min="1"
              />
            </div>

            <div className="task-location-note">
              <span>📍</span>
              <div>
                <strong>Location</strong>
                <p>Your location will be used to find nearby helpers.</p>
              </div>
            </div>

            <button type="submit" className="btn btn-primary-custom w-100 mt-4">
              Post Task →
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default CreateTask;
