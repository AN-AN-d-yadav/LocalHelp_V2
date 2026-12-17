
import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./Payment.css";

function Payment() {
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

        <div className="payment-heading">
          <span className="section-tag">SECURE PAYMENT</span>
          <h2>Complete Your Payment</h2>
          <p>Review your task details before proceeding.</p>
        </div>

        <div className="payment-container">

          <div className="payment-details">
            <h5>Payment Summary</h5>

            <div className="payment-task">
              <span>Task</span>
              <strong>Task Title</strong>
            </div>

            <div className="payment-row">
              <span>Helper Charges</span>
              <strong>₹300</strong>
            </div>

            <div className="payment-row">
              <span>Platform Fee</span>
              <strong>₹0</strong>
            </div>

            <div className="payment-total">
              <span>Total Amount</span>
              <strong>₹300</strong>
            </div>

            <button className="payment-button">
              Proceed to Payment
            </button>

            <p className="payment-note">
              🔒 Your payment information is secure.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Payment;
