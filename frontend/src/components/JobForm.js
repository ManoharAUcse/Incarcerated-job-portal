// src/components/JobForm.js
import React, { useState } from "react";
import { API_URL } from "../api"; // Make sure api.js exists and exports API_URL

function JobForm({ onJobAdded }) {
  const [form, setForm] = useState({
    title: "",
    employer: "",
    description: "",
    location: ""
  });
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/jobs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Job added successfully!");
        setForm({ title: "", employer: "", description: "", location: "" });
        if (onJobAdded) onJobAdded(); // Notify parent to reload job list
      } else {
        setMessage(`Error: ${data.error}`);
      }
    } catch (err) {
      setMessage("Network error");
    }
  };

  return (
    <form className="job-form" onSubmit={handleSubmit}>
      <h2>Post a Job</h2>
      <input
        type="text"
        placeholder="Job Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Employer"
        value={form.employer}
        onChange={(e) => setForm({ ...form, employer: e.target.value })}
        required
      />
      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Location"
        value={form.location}
        onChange={(e) => setForm({ ...form, location: e.target.value })}
        required
      />
      <button type="submit">Add Job</button>
      {message && <p>{message}</p>}
    </form>
  );
}

export default JobForm;
