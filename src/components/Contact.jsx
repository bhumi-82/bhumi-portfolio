
import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Code2,
  Send,
  Sparkles,
  ArrowUpRight,
  User,
  AtSign,
  MessageSquare,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const contactItems = [
  {
    icon: Mail,
    title: "Email",
    detail: "jariwalabhumi@gmail.com",
    link: "mailto:jariwalabhumi@gmail.com",
    label: "SEND AN EMAIL",
  },
  {
    icon: Code2,
    title: "LinkedIn",
    detail: "Connect professionally",
    link: "https://www.linkedin.com/in/bhumi-jariwala-28815b376/",
    label: "VIEW PROFILE",
  },
  {
    icon: Code2,
    title: "GitHub",
    detail: "Explore my projects",
    link: "https://github.com/bhumi-82",
    label: "VIEW PROJECTS",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus("sending");
    setStatusMessage("");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setStatusMessage(
        "Email configuration is missing. Please check your .env.local file."
      );
      return;
    }

    const templateParams = {
      name: formData.name,
      email: formData.email,
      title: formData.subject,
      message: formData.message,
      time: new Date().toLocaleString(),
    };

    try {
      await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        publicKey
      );

      setStatus("success");
      setStatusMessage(
        "Your message has been sent successfully! Thank you for contacting me."
      );

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS error:", error);

      setStatus("error");
      setStatusMessage(
        error?.text || "Message could not be sent. Please try again."
      );
    }
  };

  return (
    <section className="section contact contact-v2" id="contact">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="section-label">
          <Sparkles size={14} /> GET IN TOUCH
        </p>

        <h2>
          Let's Work <span>Together.</span>
        </h2>
      </motion.div>

      <motion.p
        className="contact-description"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        Have an internship opportunity or an interesting project?
        Let's connect and create something meaningful.
      </motion.p>

      {/* Contact cards */}
      <div className="contact-grid">
        {contactItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.a
              className="contact-card contact-card-v2"
              href={item.link}
              target={item.title === "Email" ? undefined : "_blank"}
              rel={item.title === "Email" ? undefined : "noreferrer"}
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -7 }}
            >
              <div className="contact-icon">
                <Icon size={24} />
              </div>

              <h3>{item.title}</h3>
              <p>{item.detail}</p>

              <div className="contact-card-bottom">
                <span>{item.label}</span>
                <ArrowUpRight size={18} />
              </div>
            </motion.a>
          );
        })}
      </div>

      {/* Working EmailJS contact form */}
      <motion.div
        className="contact-form-wrapper"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="contact-form-heading">
          <span className="contact-cta-label">
            <span className="status-dot"></span>
            SEND A MESSAGE
          </span>

          <h3>Let's start a conversation.</h3>
          <p>
            Have a question or opportunity? Fill out the form below.
            I'll get back to you as soon as possible.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-row">
            <div className="form-group">
              <label htmlFor="contact-name">
                <User size={16} /> Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
                maxLength={100}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">
                <AtSign size={16} /> Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                maxLength={150}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="contact-subject">
              <MessageSquare size={16} /> Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="What is this about?"
              value={formData.subject}
              onChange={handleChange}
              required
              maxLength={150}
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-message">
              <MessageSquare size={16} /> Your Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Write your message here..."
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
              maxLength={3000}
            />
          </div>

          {statusMessage && (
            <div
              className={`contact-form-status ${status}`}
              role="status"
              aria-live="polite"
            >
              {status === "success" && <CheckCircle2 size={19} />}
              {status === "error" && <AlertCircle size={19} />}
              {status === "sending" && <LoaderCircle size={19} />}
              <span>{statusMessage}</span>
            </div>
          )}

          <button
            type="submit"
            className="primary-btn contact-submit-btn"
            disabled={status === "sending"}
          >
            {status === "sending" ? (
              <>
                <LoaderCircle className="spin-icon" size={18} />
                Sending...
              </>
            ) : (
              <>
                <Send size={17} />
                Send Message
                <ArrowUpRight size={18} />
              </>
            )}
          </button>
        </form>
      </motion.div>

      {/* Existing CTA
      <motion.div
        className="contact-cta"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <div>
          <span className="contact-cta-label">
            <span className="status-dot"></span>
            OPEN TO OPPORTUNITIES
          </span>

          <h3>Have something in mind?</h3>
          <p>Let's start a conversation.</p>
        </div>

        <a
          href="mailto:jariwalabhumi@gmail.com"
          className="primary-btn contact-btn"
        >
          <Send size={17} /> Say Hello
        </a>
      </motion.div> */}
    </section>
  );
}
