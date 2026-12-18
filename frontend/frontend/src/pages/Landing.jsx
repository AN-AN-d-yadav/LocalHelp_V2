
import { Link, useNavigate } from "react-router-dom";
import "./Landing.css";

function Landing() {
  const navigate = useNavigate();

  // Get the current user's authentication details
  const accessToken = localStorage.getItem("accessToken");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  // Check whether the user is logged in
  const isLoggedIn = Boolean(accessToken && user);

  // Select dashboard according to the user's role
  const dashboardPath =
    user?.role === "REQUESTER"
      ? "/requester/dashboard"
      : "/helper/dashboard";

  // Clear authentication data and redirect to Login
  function handleLogout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  }

  return (
    <div className="landing-page">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg landing-navbar">
        <div className="container">
          <Link className="navbar-brand brand-logo" to="/">
            <span className="brand-icon">⌂</span>
            Local<span>Help</span>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">
            <ul className="navbar-nav mx-auto gap-lg-3">
              <li className="nav-item">
                <a className="nav-link" href="#how-it-works">
                  How it works
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#services">
                  Services
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#about">
                  About
                </a>
              </li>
            </ul>

            {/* Show different buttons based on authentication status */}
            <div className="d-flex gap-2">
              {isLoggedIn ? (
                <>
                  <Link to={dashboardPath} className="btn btn-primary-custom">
                    My Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="btn btn-login"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-login">
                    Log in
                  </Link>

                  <Link to="/register" className="btn btn-primary-custom">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 hero-content">
              <span className="hero-tag">
                YOUR NEIGHBOURHOOD, YOUR COMMUNITY
              </span>

              <h1>
                A helping hand,
                <br />
                right <span>around you.</span>
              </h1>

              <p>
                Find trusted people nearby for everyday tasks. Get things done,
                or earn by helping others in your locality.
              </p>

              <div className="hero-buttons">
                <Link
                  to={isLoggedIn ? dashboardPath : "/register"}
                  className="btn btn-primary-custom"
                >
                  {isLoggedIn ? "Go to Dashboard" : "Find Help Nearby"}{" "}
                  <span>→</span>
                </Link>

                <Link
                  to={isLoggedIn ? dashboardPath : "/register"}
                  className="btn btn-outline-custom"
                >
                  {isLoggedIn ? "Open Dashboard" : "Become a Helper"}
                </Link>
              </div>

              <div className="hero-highlights">
                <div>⚡ Quick & Local</div>
                <div>♡ Trusted People</div>
                <div>⌖ Near You</div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="hero-visual">
                <div className="hero-circle">
                  <div className="hero-illustration">🏡</div>
                  <div className="floating-note note-one">📍 Near you</div>
                  <div className="floating-note note-two">👋 Say hello!</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works" id="how-it-works">
        <div className="container">
          <div className="section-heading text-center">
            <span className="section-tag">SIMPLE AS 1, 2, 3</span>
            <h2>
              Getting help is <span>easy.</span>
            </h2>
            <p>
              Small tasks become easier when your neighbourhood comes together.
            </p>
          </div>

          <div className="row g-4 mt-4">
            <div className="col-md-4">
              <div className="step-card">
                <div className="step-number">01</div>
                <div className="step-icon">📝</div>
                <h4>Post what you need</h4>
                <p>
                  Describe your task, set your budget and share your location.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="step-card">
                <div className="step-number">02</div>
                <div className="step-icon">🤝</div>
                <h4>Connect with a helper</h4>
                <p>
                  Nearby helpers can discover your task and offer their help.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="step-card">
                <div className="step-number">03</div>
                <div className="step-icon">🎉</div>
                <h4>Get things done</h4>
                <p>Coordinate with your helper and get your task completed.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services-section" id="services">
        <div className="container">
          <div className="services-header">
            <div>
              <span className="section-tag">A LITTLE HELP GOES A LONG WAY</span>
              <h2>
                What do you need <span>help with?</span>
              </h2>
            </div>

            <p>
              From everyday errands to those little tasks you've been putting
              off.
            </p>
          </div>

          <div className="row g-4 mt-3">
            <div className="col-6 col-lg-3">
              <div className="service-card service-peach">
                <div className="service-icon">🛒</div>
                <h5>Daily Errands</h5>
                <p>Groceries, pickups and little errands.</p>
              </div>
            </div>

            <div className="col-6 col-lg-3">
              <div className="service-card service-green">
                <div className="service-icon">🏠</div>
                <h5>Home Help</h5>
                <p>Small repairs and household assistance.</p>
              </div>
            </div>

            <div className="col-6 col-lg-3">
              <div className="service-card service-yellow">
                <div className="service-icon">📦</div>
                <h5>Moving & Delivery</h5>
                <p>Help moving things and local deliveries.</p>
              </div>
            </div>

            <div className="col-6 col-lg-3">
              <div className="service-card service-lavender">
                <div className="service-icon">🧑‍💻</div>
                <h5>Everyday Support</h5>
                <p>Tech help, paperwork and more.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community CTA */}
      <section className="community-cta" id="about">
        <div className="container">
          <div className="community-content text-center">
            <span className="section-tag">BETTER TOGETHER</span>

            <h2>
              Your neighbourhood is
              <br />
              <span>full of helping hands.</span>
            </h2>

            <p>
              Be part of a community where asking for help is easy and offering
              help makes a difference.
            </p>

            <Link
              to={isLoggedIn ? dashboardPath : "/register"}
              className="btn btn-primary-custom"
            >
              {isLoggedIn ? "Go to Dashboard →" : "Join the Community →"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;
