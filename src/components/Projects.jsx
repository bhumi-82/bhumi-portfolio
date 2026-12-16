
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  ExternalLink,
  FolderCode,
  Sparkles,
} from "lucide-react";

const projects = [
  {
    title: "Electronics Management System",
    category: "Backend",
    description:
      "An application for managing electronic items and records with an organized management system.",
    tech: ["ASP.NET", "C#", "Database"],
    github:
      "https://github.com/bhumi-82/Electronics-Management-System",
    number: "01",
  },
  {
    title: "RestaurantOrderAPI",
    category: "Backend",
    description:
      "A restaurant ordering API project developed using C# for handling restaurant order operations.",
    tech: ["C#", "REST API"],
    github:
      "https://github.com/bhumi-82/RestaurantOrderAPI",
    number: "02",
  },
  {
    title: "Restaurant Website",
    category: "Frontend",
    description:
      "A restaurant website project focused on modern interface design and user experience.",
    tech: ["Next.js", "JavaScript", "CSS"],
    github:
      "https://github.com/bhumi-82/restaurant-website",
    number: "03",
  },
  {
    title: "TorqueHub",
    category: "Full Stack",
    description:
      "A full-stack e-commerce platform project built with modern web technologies.",
    tech: ["React", "Node.js", "Express", "MySQL"],
    github:
      "https://github.com/bhumi-82/TorqueHub",
    number: "04",
  },
];

const filters = ["All", "Frontend", "Backend", "Full Stack"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section className="projects-v2 section" id="projects">
      <div className="projects-container">
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-kicker">
            <Sparkles size={15} /> MY CREATIVE WORK
          </span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            A collection of projects where ideas turn into
            real digital experiences.
          </p>
        </motion.div>

        <div className="project-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={
                activeFilter === filter ? "active" : ""
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <motion.div layout className="projects-grid-v2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.title}
                className="project-card-v2"
                initial={{ opacity: 0, y: 25, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
              >
                <div className="project-card-top">
                  <div className="project-icon">
                    <FolderCode size={25} />
                  </div>

                  <span className="project-number">
                    /{project.number}
                  </span>
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-github"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <Code2 size={17} />
                  View Source
                  <ExternalLink size={15} />
                </a>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="all-projects-link">
          <a
            href="https://github.com/bhumi-82?tab=repositories"
            target="_blank"
            rel="noreferrer"
          >
            Explore All GitHub Projects
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
