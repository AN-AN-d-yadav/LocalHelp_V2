
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const { login, logout } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    username: "",
    password: ""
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

    const username = formData.username.trim();
    const password = formData.password;

    // Prevent submitting empty or whitespace-only credentials.
    if (!username || !password.trim()) {
      setError("Please enter your username and password.");
      return;
    }

    setLoading(true);

    try {
      const loginResponse = await fetch(
        "http://127.0.0.1:8000/api/accounts/login/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username,
            password
          })
        }
      );

      const tokenData = await loginResponse.json();

      if (!loginResponse.ok) {
        throw new Error("Invalid username or password.");
      }

      localStorage.setItem("refreshToken", tokenData.refresh);

      const profileResponse = await fetch(
        "http://127.0.0.1:8000/api/accounts/profile/",
        {
          headers: {
            Authorization: `Bearer ${tokenData.access}`
          }
        }
      );

      const userData = await profileResponse.json();

      if (!profileResponse.ok) {
        throw new Error("Unable to fetch user profile.");
      }

      if (userData.role !== "REQUESTER" && userData.role !== "HELPER") {
        throw new Error("Invalid user role.");
      }

      // Update shared authentication state after successful login.
      login(userData, tokenData.access);

      if (userData.role === "REQUESTER") {
        navigate("/requester/dashboard", { replace: true });
      } else {
        navigate("/helper/dashboard", { replace: true });
      }

    } catch (err) {
      logout();
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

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

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    name="username"
                    className="form-control auth-input"
                    placeholder="Enter your username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control auth-input"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                {error && (
                  <div className="alert alert-danger">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary-custom w-100"
                  disabled={loading}
                >
                  {loading ? "Logging In..." : "Log In"}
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
