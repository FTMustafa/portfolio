import "./Projects.css";
import { useEffect, useState } from "react";
import ScrambleText from "../../components/ScrambleText";

function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const GITHUB_USERNAME = "FTMustafa";

  useEffect(() => {
    document.body.style.overflowY = "hidden";

    const fetchRepos = async () => {
      try {
        const response = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&direction=desc`,
        );
        const data = await response.json();
        // Forklanmamış ve açıklaması olan projeleri filtreleme:
        // const filteredData = data.filter(repo => !repo.fork);
        setRepos(data);
        setLoading(false);
      } catch (error) {
        console.error("GitHub verisi çekilemedi:", error);
        setLoading(false);
      }
    };

    fetchRepos();

    const timer = setTimeout(() => {
      document.body.style.overflowY = "auto";
    }, 500);

    return () => {
      document.body.style.overflowY = "auto";
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      className="projects fade-in"
      style={{
        justifyContent: "flex-start",
        paddingTop: "3rem",
        paddingBottom: "50px",
      }}
    >
      <header
        className="projects-header"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <h1 style={{ marginTop: 0, marginBottom: "15px" }}>
          <ScrambleText text="My Projects" duration={1000} />
        </h1>
        <p className="projects-subtitle" style={{ marginTop: 0 }}>
          Here are some of my open source projects from GitHub.
        </p>
      </header>

      {loading ? (
        <div className="loading-container">
          <div className="loader"></div>
          <p>Fetching repositories...</p>
        </div>
      ) : (
        <div className="projects-grid">
          <div className="project-card">
            <div className="card-top" style={{ gap: "1rem", alignItems: "flex-start" }}>
              <h3>
                Skin Lesion Segmentation in Dermoscopic Images with U-Net-Based
                Architectures
              </h3>
              <span
                className="language-tag"
                style={{
                  background: "rgba(0, 216, 255, 0.15)",
                  color: "#00d8ff",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                Paper • PDF
              </span>
            </div>
            <p className="description">
              A comparative study of seven U-Net-based models (U-Net, Attention
              U-Net, and U-Net++ with ResNet-34 &amp; EfficientNet-B0 encoders)
              on 12,703 dermoscopic images (HAM10000, ISIC 2016/2018) towards
              melanoma detection, reaching up to 94.06% Dice and 89.56% IoU.
            </p>
            <div className="card-footer">
              <div className="stats">
                <span>📄 ICET 2026 Proceedings (pp. 442–448)</span>
              </div>
              <a
                href="https://webupload.gazi.edu.tr/upload/39/2026/12/11/802bc880-e742-443b-80ea-4a8a65ac9ed4-icet-2026-proceedings.pdf#page=442"
                target="_blank"
                rel="noopener noreferrer"
                className="repo-link"
              >
                View Paper &rarr;
              </a>
            </div>
          </div>

          <div className="project-card">
            <div className="card-top">
              <h3>Seminer Raporu</h3>
              <span
                className="language-tag"
                style={{
                  background: "rgba(0, 216, 255, 0.15)",
                  color: "#00d8ff",
                }}
              >
                PDF
              </span>
            </div>
            <p className="description">
              Bilgisayar Mühendisliği yüksek lisans döneminde hazırladığım
              seminer çalışmamın detaylı akademik raporu.
            </p>
            <div className="card-footer">
              <div className="stats">
                <span>📄 Seminer Raporu</span>
              </div>
              <a
                href="/seminer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="repo-link"
              >
                View PDF &rarr;
              </a>
            </div>
          </div>

          {Array.isArray(repos) &&
            repos.map((repo) => (
              <div className="project-card" key={repo.id}>
                <div className="card-top">
                  <h3>{repo.name}</h3>
                  <span className="language-tag">
                    {repo.language || "Code"}
                  </span>
                </div>
                <p className="description">
                  {repo.description || "No description provided."}
                </p>
                <div className="card-footer">
                  <div className="stats">
                    <span>★ {repo.stargazers_count}</span>
                    <span>⑂ {repo.forks_count}</span>
                  </div>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="repo-link"
                  >
                    View Repo &rarr;
                  </a>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default Projects;
