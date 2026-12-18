
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiFetch } from "../services/api";
import "./Dashboard.css";
import "./VerifyOTP.css";

function VerifyOTP() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleVerify(e) {
    e.preventDefault();

    if (loading) return;

    if (!id || !/^\d+$/.test(id)) {
      setError("Invalid task ID.");
      return;
    }

    if (!/^\d{4}$/.test(otp)) {
      setError("Please enter a valid 4-digit OTP.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await apiFetch(`/tasks/verify-otp/${id}/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ otp })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "OTP verification failed.");
      }

      alert("Task completed successfully!");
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

          <Link to="/my-tasks" className="back-home">
            ← My Tasks
          </Link>
        </div>
      </nav>

      <div className="container py-5">
        <div className="otp-container">
          <div className="otp-icon">🔐</div>

          <span className="section-tag">FINAL STEP</span>

          <h2>Verify Task Completion</h2>

          <p>
            Your helper has requested task completion.
            Enter the OTP shared with you to confirm completion.
          </p>

          <form className="otp-form" onSubmit={handleVerify}>
            <label htmlFor="otp">Enter your 4-digit OTP</label>

            <input
              type="text"
              id="otp"
              maxLength="4"
              inputMode="numeric"
              placeholder="••••"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              required
            />

            {error && (
              <div className="alert alert-danger mt-3">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="otp-submit"
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify & Complete Task"}
            </button>
          </form>

          <small>
            Only share your OTP after the task is completed.
          </small>
        </div>
      </div>
    </div>
  );
}

export default VerifyOTP;
