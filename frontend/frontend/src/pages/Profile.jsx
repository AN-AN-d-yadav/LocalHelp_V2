
import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./Profile.css";

function Profile() {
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

        <div className="profile-container">

          <div className="profile-header">
            <div className="profile-avatar">A</div>

            <div>
              <span className="section-tag">MY ACCOUNT</span>
              <h2>Anand Kumar</h2>
              <p>LocalHelp Member</p>
            </div>
          </div>

          <div className="profile-section">
            <h5>Personal Information</h5>

            <div className="profile-info-row">
              <span>Username</span>
              <strong>anand123</strong>
            </div>

            <div className="profile-info-row">
              <span>Email Address</span>
              <strong>anand@example.com</strong>
            </div>

            <div className="profile-info-row">
              <span>Account Role</span>
              <strong>Requester</strong>
            </div>
          </div>

          <div className="profile-section">
            <h5>Account Settings</h5>

            <div className="profile-action">
              <div>
                <strong>Edit Profile</strong>
                <p>Update your personal information.</p>
              </div>
              <span>→</span>
            </div>

            <div className="profile-action">
              <div>
                <strong>Change Password</strong>
                <p>Keep your account secure.</p>
              </div>
              <span>→</span>
            </div>
          </div>

          <Link to="/login" className="btn btn-outline-custom w-100 mt-4">
            Log Out
          </Link>

        </div>
      </div>
    </div>
  );
}

export default Profile;
