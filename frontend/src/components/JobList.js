// src/components/JobList.js
import React, { useState, useEffect } from "react";
import { API_URL } from "../api";

function JobList({ refresh }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      const res = await fetch(`${API_URL}/jobs`);
      const data = await res.json();

      if (res.ok) {
        setJobs(data);
      } else {
        setError(data.error || "Failed to fetch jobs");
      }
    } catch (err) {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  // Fetch jobs on mount or when `refresh` changes
  useEffect(() => {
    fetchJobs();
  }, [refresh]);

  if (loading) return <p>Loading jobs...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="job-list">
      <h2>Available Jobs</h2>
      {jobs.length === 0 && <p>No jobs available yet.</p>}
      {jobs.map((job) => (
        <div className="job-card" key={job.id}>
          <h3>{job.title}</h3>
          <p><strong>Employer:</strong> {job.employer}</p>
          <p>{job.description}</p>
          <p><strong>Location:</strong> {job.location}</p>
        </div>
      ))}
    </div>
  );
}

export default JobList;
