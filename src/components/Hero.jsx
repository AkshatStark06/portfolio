import "./Hero.css";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Hi, I'm Akshat Srivastava
      </motion.h1>

      <p>Data Analyst | Data Scientist</p>

      <p className="tagline">
        Turning data into actionable business insights using SQL, Python & Power BI.
      </p>

      <a href="/resume.pdf" className="resume-btn" target="_blank">
        Download Resume
      </a>
    </section>
  );
};

export default Hero;