import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent("Portfolio Contact");
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href = `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-heading">
        <span>05 / GET IN TOUCH</span>
        <h2>
          Let's Work <span>Together</span>
        </h2>
        <p>
          Have an opportunity, collaboration or interesting idea?
          I'd love to hear from you.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Let's Connect</h3>
          <p>
            I'm interested in AI, Machine Learning, Data Science
            and innovative technology projects.
          </p>

          <a href="mailto:bijinbiju303@gmail.com">
            <strong>Email</strong>
            <span>bijinbiju303@gmail.com</span>
          </a>

          <a
            href="https://www.linkedin.com/in/bijinbiju/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>LinkedIn</strong>
            <span>linkedin.com/in/bijinbiju</span>
          </a>

          <a
            href="https://github.com/bijin-biju"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>GitHub</strong>
            <span>github.com/bijin-biju</span>
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            value={form.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Send Message ↗</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;