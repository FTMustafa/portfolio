import "./About.css";
import { useEffect } from "react";

function About() {
  useEffect(() => {
    document.body.style.overflowY = "hidden";

    const timer = setTimeout(() => {
      document.body.style.overflowY = "auto";
    }, 500);

    return () => {
      document.body.style.overflowY = "auto";
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="about fade-in">
      <main>
        <article>
          <h2>Who Am I?</h2>
          <p>
            I'm Mustafa, a software developer and Computer Engineering M.Sc.
            student passionate about building responsive, user-friendly web and
            mobile applications with React and Flutter. Alongside full-stack
            development, I conduct research in deep learning and medical image
            segmentation with Python—including a published paper at ICET 2026 on
            U-Net-based skin lesion segmentation.
          </p>
        </article>

        <article>
          <h2>Education</h2>
          <div className="education-list">
            <div className="education-item">
              <div className="education-header">
                <h3>M.Sc. in Computer Engineering</h3>
                <span className="edu-date">2025 – Present</span>
              </div>
              <div className="education-meta">
                <span className="edu-school">Trakya University</span>
                <span className="edu-gpa">GPA: 90.73 / 100</span>
              </div>
            </div>

            <div className="education-item">
              <div className="education-header">
                <h3>B.Sc. in Computer Engineering</h3>
                <span className="edu-date">2021 – 2025</span>
              </div>
              <div className="education-meta">
                <span className="edu-school">Trakya University</span>
                <span className="edu-gpa">GPA: 3.06 / 4.00</span>
              </div>
            </div>
          </div>
        </article>

        <article>
          <h2>Career Goals</h2>
          <p>
            I aim to engineer impactful full-stack and AI-driven products that
            solve real-world problems, contribute to open-source communities,
            and keep pushing my craft across both software engineering and
            applied deep learning.
          </p>
        </article>

        <article>
          <h2>Outside of Coding</h2>
          <p className="interests-intro">In my free time, I enjoy:</p>
          <div className="interests-tags">
            <span className="interest-tag">Tech Trends</span>
            <span className="interest-tag">Football</span>
            <span className="interest-tag">Digital Art &amp; Animation</span>
          </div>
        </article>
      </main>
    </div>
  );
}

export default About;
