import "./Projects.css";
import { motion } from "framer-motion";

import amazon from "../assets/amazon.png";
import spotify from "../assets/spotify.png";
import netflix from "../assets/netflix.png";
import abtest from "../assets/abtest.png";

const Projects = () => {
  return (
    <motion.section
      id="projects"
      className="projects"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <h2>Projects</h2>

      <div className="projects-grid">

        <div className="project-card">
          <img src={amazon} alt="" />
          <div className="overlay">
            <h3>Amazon Sales Dashboard</h3>
            <p>Power BI dashboard for revenue & KPI tracking</p>
            <div className="buttons">
              <a href="#">GitHub</a>
              <a href="#">Live</a>
            </div>
          </div>
        </div>

        <div className="project-card">
          <img src={spotify} alt="" />
          <div className="overlay">
            <h3>Spotify Analysis</h3>
            <p>Engagement & content performance insights</p>
            <div className="buttons">
              <a href="#">GitHub</a>
              <a href="#">Live</a>
            </div>
          </div>
        </div>

        <div className="project-card">
          <img src={netflix} alt="" />
          <div className="overlay">
            <h3>Netflix Content Analysis</h3>
            <p>EDA + KPI dashboard</p>
            <div className="buttons">
              <a href="#">GitHub</a>
              <a href="#">Live</a>
            </div>
          </div>
        </div>

        <div className="project-card">
          <img src={abtest} alt="" />
          <div className="overlay">
            <h3>A/B Testing Framework</h3>
            <p>Statistical analysis for campaigns</p>
            <div className="buttons">
              <a href="#">GitHub</a>
              <a href="#">Live</a>
            </div>
          </div>
        </div>

      </div>
    </motion.section>
  );
};

export default Projects;