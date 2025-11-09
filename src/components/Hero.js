import React from "react";
import styles from "../styles/Hero.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const Hero = () => (
  <header id="hero-section" className={styles.heroSection}>
    <div className={styles.container}>
      <motion.h1
        className={styles.name}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ duration: 0.6 }}
      >
        RESHETHA S
      </motion.h1>
      <motion.p
        className={styles.role}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.15, duration: 0.6 }}
      >
        WEB DEVELOPMENT INTERN | UI/UX ENTHUSIAST
      </motion.p>
      <motion.p
        className={styles.summaryText}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        A passionate and quick-learning individual with a solid understanding of
        both front-end and back-end development. Excited to gain practical
        experience and contribute to real-world projects, leveraging recent
        UI/UX traineeship experience.
      </motion.p>

      <motion.div
        className={styles.contactLinks}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.45, duration: 0.6 }}
      >
        <a
          href="https://linkedin.com/in/reshetha"
          target="_blank"
          rel="noreferrer"
          className={`${styles.btn} ${styles.primaryBtn}`}
        >
          <FontAwesomeIcon icon={faLinkedinIn} /> LinkedIn
        </a>
        <a
          href="mailto:reshesiva444@gmail.com"
          className={`${styles.btn} ${styles.secondaryBtn}`}
        >
          <FontAwesomeIcon icon={faEnvelope} /> Email Me
        </a>
      </motion.div>
    </div>
  </header>
);

export default Hero;
