
import { Link } from "react-router-dom";
import "./Login.css";

function Login() {
  return (
    <div className="auth-page">
      <div className="container">
        <div className="row min-vh-100 align-items-center justify-content-center">

          <div className="col-lg-5">
            <div className="auth-card">

              <Link to="/" className="auth-brand">
                Local<span>Help</span>
              </Link>

              <div className="auth-heading">
                <h2>Welcome back!</h2>
                <p>Log in to connect with your neighbourhood.</p>
              </div>

              <form>
                <div className="mb-3">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    className="form-control auth-input"
                    placeholder="Enter your username"
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control auth-input"
                    placeholder="Enter your password"
                  />
                </div>

                <button type="submit" className="btn btn-primary-custom w-100">
                  Log In
                </button>
              </form>

              <div className="auth-switch">
                Don't have an account?
                <Link to="/register"> Create an account</Link>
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

export default Login;
