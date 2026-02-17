import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    email: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your response has been recorded.");
    setForm({ name: "", contact: "", email: "" });
  };

  return (
    <div className="page">
      <h2>CONTACT ME</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          placeholder="Your Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="text"
          placeholder="Contact Number"
          required
          value={form.contact}
          onChange={(e) => setForm({ ...form, contact: e.target.value })}
        />

        <input
          type="email"
          placeholder="Email ID"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Contact;
