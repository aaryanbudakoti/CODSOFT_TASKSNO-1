import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function JobListings() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get('/jobs');
        setJobs(res.data);
      } catch (error) {
        console.error('Failed to fetch jobs:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (loading) return <p style={{ padding: '32px' }}>Loading jobs...</p>;

  return (
    <div style={{ padding: '32px' }}>
      <h2>Job Listings</h2>
      {jobs.length === 0 && <p>No jobs found.</p>}
      {jobs.map((job) => (
        <div key={job._id} style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '12px',
        }}>
          <h3 style={{ margin: '0 0 8px' }}>{job.title}</h3>
          <p style={{ margin: '0 0 4px', color: '#555' }}>{job.location} · {job.jobType}</p>
          <p style={{ margin: '0 0 12px', color: '#555' }}>{job.category}</p>
          <Link to={`/jobs/${job._id}`} style={{ color: '#185FA5' }}>View details →</Link>
        </div>
      ))}
    </div>
  );
}

export default JobListings;