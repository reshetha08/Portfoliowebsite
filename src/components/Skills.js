import React from "react";
import styles from "../styles/Skills.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCode } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

const skillsData = [
  { title: "Web Development", details: "HTML, CSS, JavaScript" },
  { title: "Programming Languages", details: "Python, Java" },
  { title: "Tools & Platform", details: "Git, VS Code, Figma" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const Skills = () => (
  <section id="skills" className={`${styles.section} ${styles.skillsSection}`}>
    <div className={`container ${styles.container}`}>
      <h2 className={styles.sectionTitle}>
        <FontAwesomeIcon icon={faCode} /> Skills
      </h2>
      <div className={styles.skillsGrid}>
        {skillsData.map(({ title, details }, i) => (
          <motion.div
            key={title}
            className={styles.skillCategory}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            transition={{ duration: 0.35, delay: i * 0.15 }}
          >
            <h3>{title}</h3>
            <p>{details}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
