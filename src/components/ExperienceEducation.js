import React from "react";
import styles from "../styles/ExperienceEducation.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

const experienceData = [
  {
    title: "UI/UX Traineeship - Maiyyam",
    subtitle: "Internship",
    points: [
      "Collaborated on the design of user experiences and interfaces for digital products.",
      "Analyzed data and used data storytelling techniques to present findings and inform design decisions.",
      "Developed strong problem-solving skills while addressing design challenges.",
    ],
  },
];

const educationData = [
  {
    title: "Easwari Engineering College",
    subtitle: "Bachelor of Engineering, CSE AIML",
    extra: "Expected Graduation 2028",
    location: "Chennai",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const ExperienceEducation = () => (
  <section id="experience-education" className={styles.section}>
    <div className={`container ${styles.container}`}>
      <h2 className={styles.sectionTitle}>
        <FontAwesomeIcon icon={faBriefcase} /> Experience & Education
      </h2>
      <div className={styles.gridLayout}>
        <motion.div
          className={styles.card}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
        >
          <h3>{experienceData[0].title}</h3>
          <p className={styles.subtitle}>{experienceData[0].subtitle}</p>
          <ul>
            {experienceData[0].points.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </motion.div>
        <motion.div
          className={styles.card}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <h3>{educationData[0].title}</h3>
          <p className={styles.subtitle}>{educationData[0].subtitle}</p>
          <p>{educationData[0].extra}</p>
          <p className={styles.location}>{educationData[0].location}</p>
        </motion.div>
      </div>
    </div>
  </section>
);

export default ExperienceEducation;
