
import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./HelpSupport.css";

function HelpSupport() {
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

        <div className="support-heading">
          <span className="section-tag">WE'RE HERE FOR YOU</span>
          <h2>How can we help?</h2>
          <p>Find answers or get in touch with our support team.</p>
        </div>

        <div className="support-grid">

          <div className="support-card">
            <div>📖</div>
            <h5>FAQs</h5>
            <p>Find answers to common questions about LocalHelp.</p>
            <button className="support-link">Explore FAQs →</button>
          </div>

          <div className="support-card">
            <div>✉️</div>
            <h5>Contact Support</h5>
            <p>Need assistance? Reach out to our support team.</p>
            <button className="support-link">Contact Us →</button>
          </div>

          <div className="support-card">
            <div>🛡️</div>
            <h5>Safety & Trust</h5>
            <p>Learn how we help keep our community safe.</p>
            <button className="support-link">Learn More →</button>
          </div>

        </div>

      </div>
    </div>
  );
}

export default HelpSupport;
