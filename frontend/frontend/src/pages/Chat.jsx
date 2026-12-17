
import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./Chat.css";

function Chat() {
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
        <div className="chat-heading">
          <span className="section-tag">LET'S CONNECT</span>
          <h2>Messages</h2>
          <p>Stay connected with your neighbourhood helpers.</p>
        </div>

        <div className="chat-container">

          <div className="chat-sidebar">
            <h5>Conversations</h5>

            <div className="chat-empty">
              <div>💬</div>
              <p>No conversations yet.</p>
            </div>
          </div>

          <div className="chat-main">
            <div className="chat-welcome">
              <div>👋</div>
              <h4>Your conversations will appear here</h4>
              <p>
                Once you connect with someone for a task,
                you can chat with them here.
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Chat;
