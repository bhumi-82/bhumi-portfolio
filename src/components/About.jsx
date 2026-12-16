
import { motion } from "framer-motion";
import {
  Code2,
  GraduationCap,
  Rocket,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const items = [
  {
    icon: GraduationCap,
    number: "01",
    title: "Education",
    description: "B.Sc. Information Technology",
    detail: "Building a strong foundation in IT",
  },
  {
    icon: Code2,
    number: "02",
    title: "Development",
    description: "Frontend & Backend Development",
    detail: "Creating modern web applications",
  },
  {
    icon: Rocket,
    number: "03",
    title: "My Goal",
    description: "Building real-world applications",
    detail: "Growing as a software developer",
  },
];

export default function About() {
  return (
    <section className="section about about-v2" id="about">

      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-label">
          <Sparkles size={14} /> GET TO KNOW ME
        </p>

        <h2>
          About <span>Me.</span>
        </h2>

        <p className="about-subtitle">
          A little introduction about my journey, passion and goals.
        </p>
      </motion.div>

      <div className="about-content about-content-v2">

        <motion.div
          className="about-text about-panel"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-panel-top">
            <span className="about-mini-icon">
              <Code2 size={20} />
            </span>
            <span className="about-status">
              <span className="status-dot"></span>
              MY INTRODUCTION
            </span>
          </div>

          <h3>
            Turning ideas into
            <span> digital experiences.</span>
          </h3>

          <p>
            I am an Information Technology student passionate
            about software development and modern web technologies.
            I enjoy exploring how technology can turn creative
            ideas into useful digital solutions.
          </p>

          <p>
            I am continuously improving my programming skills,
            learning new tools and building practical projects.
            My goal is to grow into a skilled software developer
            and contribute to meaningful applications.
          </p>

          <div className="about-footer">
            <span>CREATIVITY</span>
            <span>•</span>
            <span>LEARNING</span>
            <span>•</span>
            <span>DEVELOPMENT</span>
          </div>
        </motion.div>

        <div className="about-cards about-cards-v2">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="info-card info-card-v2"
                key={item.title}
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ y: -7, scale: 1.02 }}
              >
                <div className="info-card-number">
                  {item.number}
                </div>

                <div className="info-icon">
                  <Icon size={23} />
                </div>

                <div className="info-card-content">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                  <small>{item.detail}</small>
                </div>

                <ArrowUpRight
                  className="info-arrow"
                  size={19}
                />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
