
import { motion } from "framer-motion";
import {
  ArrowUp,
  Mail,
  Code2,
  Sparkles
} from "lucide-react";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer footer-v2">

      <div className="footer-main">

        {/* BRAND */}
        <motion.div
          className="footer-brand"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <a href="#home" className="footer-logo">
            Bhumi<span>.</span>
          </a>

          <p>
            Building digital experiences with creativity,
            technology and passion.
          </p>

          <div className="footer-socials">
            <a
              href="https://github.com/bhumi-82"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
            >
              <Code2 size={19} />
            </a>

            <a
              href="mailto:jariwalabhumi@gmail.com"
              aria-label="Send email"
            >
              <Mail size={19} />
            </a>
          </div>
        </motion.div>

        {/* QUICK LINKS */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        {/* DEVELOPER */}
        <div className="footer-developer">
          <div className="footer-developer-icon">
            <Code2 size={22} />
          </div>

          <h3>Let's build something amazing.</h3>

          <p>
            Interested in connecting or collaborating?
            Feel free to reach out.
          </p>

          <a href="#contact" className="footer-contact-link">
            Get in touch <ArrowUp size={15} />
          </a>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <p>
          © {currentYear} Bhumi Jariwala. All rights reserved.
        </p>

        {/* <p className="footer-made">
          Made with <Sparkles size={14} > using React
        </p> */}

        <a href="#home" className="back-to-top">
          Back to top <ArrowUp size={16} />
        </a>
      </div>

    </footer>
  );
}
