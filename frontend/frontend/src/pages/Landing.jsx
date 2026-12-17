
import { Link } from "react-router-dom";
import "./Landing.css";

function Landing() {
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

            <div className="d-flex gap-2">
              <Link to="/login" className="btn btn-login">
                Log in
              </Link>

              <Link to="/register" className="btn btn-primary-custom">
                Get Started
              </Link>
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
                Find trusted people nearby for everyday tasks.
                Get things done, or earn by helping others in your locality.
              </p>

              <div className="hero-buttons">
                <Link to="/register" className="btn btn-primary-custom">
                  Find Help Nearby <span>→</span>
                </Link>

                <Link to="/register" className="btn btn-outline-custom">
                  Become a Helper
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
                  <div className="hero-illustration">
                    🏡
                  </div>
                  <div className="floating-note note-one">📍 Near you</div>
                  <div className="floating-note note-two">👋 Say hello!</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

export default Landing;
