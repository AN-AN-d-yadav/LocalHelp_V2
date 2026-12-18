
import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-page min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="text-center mx-auto" style={{ maxWidth: "550px" }}>

          <div style={{ fontSize: "64px" }}>🔒</div>

          <span className="section-tag">ACCESS RESTRICTED</span>

          <h2 className="mt-3">Access Denied</h2>

          <p className="text-muted mt-3">
            You don't have permission to access this page.
            Please make sure you're logged in with the correct account.
          </p>

          <div className="d-flex justify-content-center gap-3 mt-4 flex-wrap">

            <Link
              to={
                JSON.parse(localStorage.getItem("user") || "null")?.role === "REQUESTER"
                  ? "/requester/dashboard"
                  : "/helper/dashboard"
              }
              className="btn btn-primary-custom"
            >
              Go to My Dashboard
            </Link>

            <button
              onClick={() => navigate(-1)}
              className="btn btn-outline-custom"
            >
              Go Back
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Unauthorized;
