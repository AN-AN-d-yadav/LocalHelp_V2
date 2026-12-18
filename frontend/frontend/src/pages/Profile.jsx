
import { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";
import { AuthContext } from "../context/AuthContext";
import "./Dashboard.css";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await apiFetch("/accounts/profile/");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to fetch profile.");
        }

        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  // Context logout clears authentication data and updates shared state.
  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  if (loading) {
    return <div className="dashboard-page text-center py-5">Loading profile...</div>;
  }

  if (error) {
    return (
      <div className="dashboard-page text-center py-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <nav className="navbar dashboard-navbar">
        <div className="container">
          <Link to="/" className="dashboard-brand">
            Local<span>Help</span>
          </Link>

          <Link
            to={user.role === "REQUESTER" ? "/requester/dashboard" : "/helper/dashboard"}
            className="back-home"
          >
            ← Dashboard
          </Link>
        </div>
      </nav>

      <div className="container py-5">
        <div className="profile-container">
          <div className="profile-header">
            <div className="profile-avatar">
              {user.username.charAt(0).toUpperCase()}
            </div>

            <div>
              <span className="section-tag">MY ACCOUNT</span>
              <h2>{user.username}</h2>
              <p>LocalHelp Member</p>
            </div>
          </div>

          <div className="profile-section">
            <h5>Personal Information</h5>

            <div className="profile-info-row">
              <span>Username</span>
              <strong>{user.username}</strong>
            </div>

            <div className="profile-info-row">
              <span>User ID</span>
              <strong>{user.id}</strong>
            </div>

            <div className="profile-info-row">
              <span>Account Role</span>
              <strong>{user.role}</strong>
            </div>
          </div>

          <div className="profile-section">
            <h5>Account Settings</h5>

            <div className="profile-action">
              <div>
                <strong>Edit Profile</strong>
                <p>Profile editing is not available yet.</p>
              </div>
            </div>

            <div className="profile-action">
              <div>
                <strong>Change Password</strong>
                <p>Password changing is not available yet.</p>
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="btn btn-outline-custom w-100 mt-4"
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
