
import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./Reviews.css";

function Reviews() {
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

        <div className="reviews-heading">
          <span className="section-tag">COMMUNITY FEEDBACK</span>
          <h2>Reviews & Ratings</h2>
          <p>See what your neighbourhood has to say.</p>
        </div>

        <div className="reviews-container">

          <div className="reviews-summary">
            <div className="rating-number">—</div>
            <div className="rating-stars">☆☆☆☆☆</div>
            <p>No ratings yet</p>
          </div>

          <div className="reviews-empty">
            <div>⭐</div>
            <h5>No reviews yet</h5>
            <p>
              Reviews from completed tasks will appear here.
              Help build trust in your community!
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Reviews;
