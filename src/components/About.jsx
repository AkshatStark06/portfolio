import "./About.css";
import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.section
      className="about"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <h2>About Me</h2>

      <p>
        I’m a Data Analyst with experience working on enterprise-level datasets,
        building SQL-driven workflows, and developing KPI-based dashboards.
      </p>

      <p>
        At Bosch, I worked on large-scale structured data (100K+ records),
        focusing on data validation, reporting accuracy, and business insights.
      </p>

      <p>
        With a background in Electrical Engineering, I bring strong analytical
        thinking and a systems-level approach to solving real-world problems.
      </p>
    </motion.section>
  );
};

export default About;