
import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Code2, Sparkles } from "lucide-react";

const commands = {
  help: [
    "Welcome to Bhumi's developer terminal!",
    "Available commands:",
    "about  - Learn about me",
    "skills - View my tech stack",
    "projects - Explore my projects",
    "contact - Get in touch",
    "clear - Clear terminal",
  ],
  about: [
    "Name: Bhumi Jariwala",
    "Education: BSc IT",
    "Role: Full Stack Developer",
    "Passion: Building creative digital experiences",
  ],
  skills: [
    "Frontend: HTML, CSS, JavaScript, React",
    "Backend: Node.js, Express.js",
    "Database: MongoDB, MySQL",
    "Tools: Git, GitHub, VS Code",
  ],
  projects: [
    "1. Electronics Management System",
    "2. RestaurantOrderAPI",
    "3. Restaurant Website",
    "4. TorqueHub",
    "GitHub: github.com/bhumi-82",
  ],
  contact: [
    "Let's build something amazing together!",
    "Email: Add your email in the Contact section.",
    "GitHub: github.com/bhumi-82",
  ],
};

export default function TerminalSection() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    "Bhumi OS [Version 1.0.0]",
    "Type 'help' to see available commands.",
  ]);

  const runCommand = (e) => {
    e.preventDefault();

    const command = input.trim().toLowerCase();

    if (!command) return;

    if (command === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const output = commands[command] || [
      `Command not found: ${command}`,
      "Type 'help' to see available commands.",
    ];

    setHistory((previous) => [
      ...previous,
      `visitor@bhumi:~$ ${command}`,
      ...output,
    ]);

    setInput("");
  };

  return (
    <section className="terminal-section section" id="terminal">
      <div className="terminal-container">
        <motion.div
          className="terminal-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-kicker">
            <Sparkles size={15} /> INTERACTIVE EXPERIENCE
          </span>

          <h2>
            Enter My <span>Developer World</span>
          </h2>

          <p>
            Explore my developer profile using this interactive terminal.
          </p>
        </motion.div>

        <motion.div
          className="terminal-window"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="terminal-topbar">
            <div className="terminal-dots">
              <span />
              <span />
              <span />
            </div>

            <div className="terminal-title">
              <Terminal size={15} />
              bhumi-portfolio — terminal
            </div>

            <Code2 size={17} />
          </div>

          <div className="terminal-body">
            <div className="terminal-output">
              {history.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>

            <form onSubmit={runCommand} className="terminal-input-row">
              <span>visitor@bhumi:~$</span>

              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command..."
                aria-label="Terminal command"
                autoComplete="off"
              />
            </form>
          </div>

          <div className="terminal-footer">
            <span>● SYSTEM ONLINE</span>
            <span>INTERACTIVE MODE</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
