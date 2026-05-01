import React from "react";
import { motion } from "framer-motion";
import "../App.css";

function Home() {
  return (
    <div className="container">

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Evana Navya Sri Lakshmi
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        AI & Data Science | Full Stack Developer
      </motion.p>

      {/* Skills */}
      <motion.div className="card"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5 }}
      >
        <h2>Skills</h2>
        <p>Python • Java • MySQL</p>
        <p>React • Spring Boot</p>
        <p>Excel • Word • Power BI</p>
      </motion.div>

      {/* Projects */}
      <motion.div className="card"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2 }}
      >
        <h2>Projects</h2>
        <p>📍 College Navigation System</p>
        <p>📊 Distill Data (Full Stack App)</p>
      </motion.div>

      {/* Links */}
      <motion.div className="card"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <h2>Connect</h2>

        <a href="https://www.linkedin.com/in/evana-navya-84386a37b/" target="_blank">
          LinkedIn
        </a>

        <a href="https://github.com/navyaevana" target="_blank">
          GitHub
        </a>

        <a href="https://www.codechef.com/" target="_blank">
          CodeChef
        </a>
      </motion.div>

    </div>
  );
}

export default Home;