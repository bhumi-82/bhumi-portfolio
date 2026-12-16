
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles, Sun, Moon } from "lucide-react";

const links = ["Home", "About", "Skills", "Projects", "Contact"];

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const handleNavigation = (link) => {
    setActive(link);
    setOpen(false);
  };

  const ThemeButton = () => (
    <motion.button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      whileTap={{ scale: 0.85, rotate: 20 }}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
          transition={{ duration: 0.2 }}
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );

  return (
    <motion.nav
      className="navbar navbar-v2"
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Logo */}
      <a
        href="#home"
        className="logo navbar-logo"
        onClick={() => handleNavigation("Home")}
      >
        Bhumi<span>.</span>
      </a>

      {/* Desktop Navigation - Center */}
      <div className="nav-links nav-links-desktop">
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className={active === link ? "active" : ""}
            onClick={() => handleNavigation(link)}
          >
            {link}
          </a>
        ))}

        <a
          href="#contact"
          className="nav-button"
          onClick={() => handleNavigation("Contact")}
        >
          Let's Talk 
        </a>
      </div>

      {/* Right Side Actions */}
      <div className="navbar-actions">
        <ThemeButton />

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-links nav-links-mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={active === link ? "active" : ""}
                onClick={() => handleNavigation(link)}
              >
                {link}
              </a>
            ))}

            <a
              href="#contact"
              className="nav-button"
              onClick={() => handleNavigation("Contact")}
            >
              Let's Talk <Sparkles size={15} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
