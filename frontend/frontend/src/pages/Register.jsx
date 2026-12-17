
import { Link } from "react-router-dom";
import "./Login.css";

function Register() {
  return (
    <div className="auth-page">
      <div className="container">
        <div className="row min-vh-100 align-items-center justify-content-center py-5">

          <div className="col-lg-5">
            <div className="auth-card">

              <Link to="/" className="auth-brand">
                Local<span>Help</span>
              </Link>

              <div className="auth-heading">
                <h2>Create an account</h2>
                <p>Join your neighbourhood and start helping.</p>
              </div>

              <form>
                <div className="mb-3">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    className="form-control auth-input"
                    placeholder="Choose a username"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email address</label>
                  <input
                    type="email"
                    className="form-control auth-input"
                    placeholder="Enter your email"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control auth-input"
                    placeholder="Create a password"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Confirm Password</label>
                  <input
                    type="password"
                    className="form-control auth-input"
                    placeholder="Confirm your password"
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">I want to join as</label>
                  <select className="form-select auth-input">
                    <option value="">Select your role</option>
                    <option value="REQUESTER">I need help</option>
                    <option value="HELPER">I want to help</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary-custom w-100">
                  Create Account
                </button>
              </form>

              <div className="auth-switch">
                Already have an account?
                <Link to="/login"> Log in</Link>
              </div>

              <Link to="/" className="back-home">
                ← Back to home
              </Link>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Register;
