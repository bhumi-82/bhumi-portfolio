
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  Rocket,
  Sparkles,
} from "lucide-react";

const journey = [
  {
    year: "Education",
    title: "BSc Information Technology",
    description:
      "Learning computer science, programming, databases and modern IT technologies.",
    icon: GraduationCap,
    tag: "ACADEMIC JOURNEY",
  },
  {
    year: "Development",
    title: "Frontend Development",
    description:
      "Building responsive websites using HTML, CSS, JavaScript and React.js.",
    icon: Code2,
    tag: "WEB DEVELOPMENT",
  },
  {
    year: "Projects",
    title: "Full Stack Projects",
    description:
      "Working on real-world projects involving frontend, backend, APIs and databases.",
    icon: Rocket,
    tag: "PRACTICAL EXPERIENCE",
  },
  {
    year: "Future Goal",
    title: "Growing as a Developer",
    description:
      "Improving my software development skills and creating meaningful digital experiences.",
    icon: Sparkles,
    tag: "WHAT'S NEXT",
  },
];

export default function Timeline() {
  return (
    <section className="timeline-section section" id="journey">
      <div className="timeline-container">
        <div className="timeline-heading">
          <span className="section-kicker">
            MY DEVELOPMENT STORY
          </span>

          <h2>
            The Journey <span>So Far</span>
          </h2>

          <p>
            Every project, every challenge and every line of code
            is part of my growth.
          </p>
        </div>

        <div className="timeline-list">
          {journey.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className={`timeline-item ${
                  index % 2 === 0 ? "left" : "right"
                }`}
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="timeline-marker">
                  <Icon size={22} />
                </div>

                <div className="timeline-card">
                  <span className="timeline-tag">
                    {item.tag}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <span className="timeline-year">
                    {item.year}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
