import "./Experience.css";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <motion.section
      className="experience"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <h2>Experience</h2>

      <div className="exp-card">
        <h3>Data Analyst – Bosch</h3>

        <ul>
          <li>Worked with large-scale datasets (100K+ records)</li>
          <li>Built advanced SQL queries (CTEs, joins, aggregations)</li>
          <li>Developed 8+ Power BI dashboards for KPI tracking</li>
          <li>Automated reporting pipelines using Python & Excel</li>
          <li>Improved reporting efficiency by 30–40%</li>
        </ul>
      </div>
    </motion.section>
  );
};

export default Experience;