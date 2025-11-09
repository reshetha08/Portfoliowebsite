import React from "react";
import styles from "../styles/Projects.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLaptopCode } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

const projectsData = [
  {
    title: "Autism Spectrum Disorder (ASD) Awareness Website",
    techStack: "HTML, CSS, Git",
    points: [
      "Designed and developed a responsive website using HTML and CSS to provide information and resources about Autism Spectrum Disorder (ASD).",
      "Created a user-friendly and visually clear interface to improve accessibility and readability.",
      "Managed the project's code and versions using Git.",
    ],
  },
  {
    title: "Employee Management System (CRUD)",
    techStack: "Java Servlets, HTML, CSS, JavaScript",
    points: [
      "Developed a fully functional CRUD (Create, Read, Update, Delete) application for employee management.",
      "Implemented the back-end logic using Java Servlets.",
      "Utilized HTML, CSS, and JavaScript for the front-end interface.",
    ],
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const Projects = () => (
  <section id="projects" className={`${styles.section} ${styles.altBackground}`}>
    <div className={`container ${styles.container}`}>
      <h2 className={styles.sectionTitle}>
        <FontAwesomeIcon icon={faLaptopCode} /> Projects
      </h2>
      {projectsData.map(({ title, techStack, points }, i) => (
        <motion.div
          key={title}
          className={`${styles.projectItem} ${
            i === projectsData.length - 1 ? styles.lastChild : ""
          }`}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          transition={{ duration: 0.35, delay: i * 0.15 }}
        >
          <h3>{title}</h3>
          <p className={styles.techStack}>{techStack}</p>
          <ul>
            {points.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Projects;
