import "./Home.css";
import ScrambleText from "../../components/ScrambleText";
import vesikalik from "../../components/Images/Mustafa-vesikalık.png";
import { useEffect, useState } from "react";

function Home() {
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      document.body.style.overflow = originalStyle;
    }, 800);

    return () => {
      document.body.style.overflow = originalStyle;
      clearTimeout(timer);
    };
  }, []);

  const handleToggle = () => {
    // Fareli masaüstü cihazlarda hover yönetiyor; tıklama kartı kilitlemesin
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    setIsExpanded((prev) => !prev);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsExpanded((prev) => !prev);
    }
  };

  return (
    <div className="home fade-in">
      <main className="home-content">
        <div className="hero-header">
          <h2 id="title">
            <ScrambleText
              text="Mustafa Mustafa"
              duration={1500}
              className="hero-name"
            />
          </h2>
          <h2 className="hero-subtitle">
            <ScrambleText
              text="Software Developer"
              duration={1800}
              className="hero-role"
            />
          </h2>
        </div>

        <div
          className={`profile-card ${isExpanded ? "expanded" : ""}`}
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          onBlur={() => setIsExpanded(false)}
          role="button"
          tabIndex={0}
          aria-expanded={isExpanded}
          aria-label="Toggle personal details"
        >
          <img src={vesikalik} alt="Mustafa" />

          <div className="card-hint" aria-hidden="true">
            <span className="hint-dot"></span>
            <span className="hint-desktop">Hover for details</span>
            <span className="hint-mobile">Tap for details</span>
          </div>

          <div className="card-overlay">
            <div className="overlay-header">
              <span className="overlay-badge">Profile</span>
              <span className="overlay-close" aria-hidden="true">✕</span>
            </div>
            <div className="card-content">
              <div className="info-row">
                <span className="info-label">Education</span>
                <span className="info-value">M.Sc. Student</span>
              </div>
              <div className="info-row">
                <span className="info-label">Focus</span>
                <span className="info-value">Web, Mobile &amp; AI</span>
              </div>
              <div className="info-row">
                <span className="info-label">Location</span>
                <span className="info-value">Edirne, Turkey</span>
              </div>
              <div className="info-row">
                <span className="info-label">Status</span>
                <span className="info-value status-value">
                  <span className="status-dot"></span>
                  Open to Work
                </span>
              </div>
            </div>
          </div>
        </div>

        <h3>
          Building web, mobile, and deep learning applications with React,
          Flutter, and Python.
        </h3>
      </main>
    </div>
  );
}

export default Home;