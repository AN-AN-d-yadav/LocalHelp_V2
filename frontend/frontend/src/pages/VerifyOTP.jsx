
import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./VerifyOTP.css";

function VerifyOTP() {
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

          <form className="otp-form">
            <label htmlFor="otp">Enter your 4-digit OTP</label>

            <input
              type="text"
              id="otp"
              maxLength="4"
              placeholder="••••"
            />

            <button type="submit" className="otp-submit">
              Verify & Complete Task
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
