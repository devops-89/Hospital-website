"use client";
import { useState } from "react";
import "./ContactForm.css";

export default function ContactForm() {
  // form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    comment: "",
  });

  // input change handle
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // input submit handle
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", form);
    alert("Form Data Submitted Successfully");
    setForm({ name: "", email: "", phone: "", comment: "" });
  };

  return (
    <section className="contact-form-section">
      {/* heading */}
      <p className="form-tag"># संपर्क करें</p>

      <h2 className="form-heading">
        क्या आपके पास <br />
        कोई प्रश्न है?
      </h2>

      {/* form start */}
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="पूरा नाम *"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="ईमेल *"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* phone field */}
        <div className="form-group">
          <input
            type="tel"
            name="phone"
            placeholder="फोन नंबर *"
            value={form.phone}
            onChange={handleChange}
            required
          />
        </div>

        {/* comment box */}
        <div className="form-group">
          <textarea
            name="comment"
            placeholder="अपना संदेश लिखें *"
            value={form.comment}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        {/* submit button */}
        <button type="submit" className="form-btn">
          संदेश भेजें
        </button>
      </form>
    </section>
  );
}
