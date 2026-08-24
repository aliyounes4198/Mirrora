import { useState } from "react";
import { submitContactMessage, whatsappLink, BUSINESS_CONTACT } from "../api.js";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

  const updateField = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setSubmitMessage("");
    setSubmitError("");
  };

  const handleSubmit = async () => {
    setSubmitError("");

    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setSubmitError("Please fill in your name, phone, and message.");
      return;
    }

    setIsSubmitting(true);

    try {
      await submitContactMessage({
        Name: form.name.trim(),
        Phone: form.phone.trim(),
        Email: form.email.trim() || null,
        Message: form.message.trim(),
      });

      setSubmitMessage("Your message has been sent. We'll get back to you shortly.");
      setForm(initialForm);
    } catch (error) {
      console.error(error);
      setSubmitError(error.message || "Could not send your message right now.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="collection-page">
      <div className="section-heading">
        <p>GET IN TOUCH</p>
        <h2>Contact MIRRORA</h2>
      </div>

      <div className="custom-layout">
        {/* BUSINESS DETAILS */}
        <div className="filters" style={{ position: "static" }}>
          <div className="filter-group">
            <span>Phone</span>
            <a
              href={`tel:${BUSINESS_CONTACT.phone.replace(/\s/g, "")}`}
              className="hero-text"
              style={{ color: "#f5f2ed" }}
            >
              {BUSINESS_CONTACT.phone}
            </a>
          </div>

          <div className="filter-group">
            <span>Email</span>
            <a
              href={`mailto:${BUSINESS_CONTACT.email}`}
              className="hero-text"
              style={{ color: "#f5f2ed" }}
            >
              {BUSINESS_CONTACT.email}
            </a>
          </div>

          <div className="filter-group">
            <span>Address</span>
            <span className="hero-text">{BUSINESS_CONTACT.address}</span>
          </div>

          <a
            href={whatsappLink("Hello MIRRORA, I have a question.")}
            className="button primary"
            target="_blank"
            rel="noreferrer"
            style={{ textAlign: "center", marginTop: "10px" }}
          >
            Chat on WhatsApp
          </a>
        </div>

        {/* CONTACT FORM */}
        <div className="custom-form">
          <label className="filter-group">
            <span>Full Name</span>
            <input
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
            />
          </label>

          <label className="filter-group">
            <span>Phone Number</span>
            <input
              type="tel"
              placeholder="e.g. 03 123 456"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
            />
          </label>

          <label className="filter-group">
            <span>Email (optional)</span>
            <input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
            />
          </label>

          <label className="filter-group">
            <span>Message</span>
            <input
              type="text"
              placeholder="How can we help?"
              value={form.message}
              onChange={(event) => updateField("message", event.target.value)}
            />
          </label>

          {submitError && <p className="hero-text">{submitError}</p>}
          {submitMessage && (
            <p className="hero-text" style={{ color: "#cfc5b8" }}>
              {submitMessage}
            </p>
          )}

          <button
            className="button primary"
            style={{ marginTop: "10px" }}
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Contact;
