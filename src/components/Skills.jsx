
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  Wrench,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const skillGroups = [
  {
    name: "Frontend",
    icon: Code2,
    color: "#c084fc",
    description: "Creating beautiful and responsive interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Vite"],
  },
  {
    name: "Backend",
    icon: Server,
    color: "#60a5fa",
    description: "Building application logic and APIs.",
    skills: ["Node.js", "Express.js", "REST APIs", "C#", "ASP.NET"],
  },
  {
    name: "Database",
    icon: Database,
    color: "#fb923c",
    description: "Working with data and database systems.",
    skills: ["MongoDB", "MySQL"],
  },
  {
    name: "Tools",
    icon: Wrench,
    color: "#4ade80",
    description: "Tools that support my development workflow.",
    skills: ["Git", "GitHub", "VS Code", "Swagger"],
  },
];

export default function Skills() {
  const [active, setActive] = useState("Frontend");

  const selectedGroup = skillGroups.find(
    (group) => group.name === active
  );

  const ActiveIcon = selectedGroup.icon;

  return (
    <section className="skills-universe section" id="skills">
      <div className="skills-universe-container">

        <motion.div
          className="skills-universe-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-kicker">
            <Sparkles size={15} /> MY TECH STACK
          </span>

          <h2>
            My Skills <span>Universe</span>
          </h2>

          <p>
            Technologies and tools I use to turn ideas into
            working digital experiences.
          </p>
        </motion.div>

        <div className="skills-category-tabs">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <button
                key={group.name}
                className={
                  active === group.name ? "active" : ""
                }
                onClick={() => setActive(group.name)}
              >
                <Icon size={17} />
                {group.name}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="skills-universe-panel"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            <div className="skills-panel-info">
              <div
                className="skills-main-icon"
                style={{ color: selectedGroup.color }}
              >
                <ActiveIcon size={32} />
              </div>

              <div>
                <span className="skills-small-label">
                  EXPLORE CATEGORY
                </span>
                <h3>{selectedGroup.name} Development</h3>
                <p>{selectedGroup.description}</p>
              </div>
            </div>

            <div className="skills-orbit">
              {selectedGroup.skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  className="skill-orbit-card"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: index * 0.08,
                    duration: 0.35,
                  }}
                  whileHover={{ y: -7, scale: 1.04 }}
                >
                  <span
                    className="skill-orbit-dot"
                    style={{ background: selectedGroup.color }}
                  />
                  <span>{skill}</span>
                  <ArrowUpRight size={15} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="skills-bottom-note">
          <Sparkles size={17} />
          Always learning. Always building. Always improving.
        </div>

      </div>
    </section>
  );
}
