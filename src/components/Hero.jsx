
import { motion } from "framer-motion";
import { ArrowDown, Code2, FileUser } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero section ai-hero" id="home">
      {/* Background */}
      <div className="hero-background">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>
      </div>

      {/* Hero Content */}
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="availability">
          <span className="status-dot"></span>
          Open to opportunities
        </div>

        <p className="hero-intro">HELLO, I'M BHUMI</p>

        <h1>
          Building the
          <br />
          <span>Digital Future.</span>
        </h1>

        <h2>Full Stack Developer</h2>

        <p className="hero-description">
          I transform ideas into meaningful digital experiences by
          combining creative design with modern web technologies.
          I enjoy building responsive, user-friendly and scalable
          applications.
        </p>

        {/* Buttons */}
        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Work
          </a>

          <a href="#contact" className="secondary-btn">
            Let's Connect
          </a>
        </div>

        {/* Social Links */}
        <div className="social-links">
          <motion.a
            href="https://github.com/bhumi-82"
            target="_blank"
            rel="noreferrer"
            className="social-icon-btn github-btn"
            aria-label="GitHub Profile"
            title="Visit GitHub"
            whileHover={{ y: -6, scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            <Code2 size={23} />
            <span>GitHub</span>
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/bhumi-jariwala-28815b376/"
            target="_blank"
            rel="noreferrer"
            className="social-icon-btn linkedin-btn"
            aria-label="LinkedIn Profile"
            title="Visit LinkedIn"
            whileHover={{ y: -6, scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
          >
            <b className="linkedin-mark">in</b>
            <span>LinkedIn</span>
          </motion.a>

          <motion.a
              href="/Bhumi_Jariwala_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn resume-btn"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="resume-label">VIEW CV ↗</span>
            </motion.a>
        </div>
      </motion.div>

      {/* Right Side AI Visual */}
      <motion.div
        className="hero-stage"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <div className="ai-orb">
          <div className="orb-ring orb-ring-one"></div>
          <div className="orb-ring orb-ring-two"></div>
          <div className="orb-ring orb-ring-three"></div>

          <div className="orb-core">
            <span>AI</span>
            <p>CREATIVE MIND</p>
          </div>

          <span className="orb-particle particle-one"></span>
          <span className="orb-particle particle-two"></span>
          <span className="orb-particle particle-three"></span>
          <span className="orb-particle particle-four"></span>
        </div>

        <motion.div
          className="hero-profile"
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <img
            src="/bhumi-profile.png"
            alt="Bhumi Jariwala"
          />
        </motion.div>

        <motion.div
          className="floating-tech tech-one"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          React.js
        </motion.div>

        <motion.div
          className="floating-tech tech-two"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 3.5, repeat: Infinity }}
        >
          Full Stack
        </motion.div>

        <motion.div
          className="floating-tech tech-three"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          Creative Developer
        </motion.div>

        <div className="stage-caption">
          DESIGNING THE FUTURE
        </div>
      </motion.div>

      {/* Scroll Down */}
      <a href="#about" className="scroll-down">
        <ArrowDown size={18} />
        <span>Scroll to explore</span>
      </a>
    </section>
  );
}
