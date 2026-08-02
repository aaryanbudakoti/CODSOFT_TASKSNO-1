import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function EmployerDashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '', description: '', category: '', location: '',
    salaryRange: '', jobType: 'full-time',
  });
  const [posting, setPosting] = useState(false);

  const fetchMyJobs = async () => {
  try {
    const res = await api.get('/jobs/my/listings');
    setJobs(res.data);
  } catch (error) {
    console.error('Failed to fetch jobs:', error);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    setPosting(true);
    try {
      await api.post('/jobs', formData);
      setFormData({ title: '', description: '', category: '', location: '', salaryRange: '', jobType: 'full-time' });
      setShowForm(false);
      fetchMyJobs();
    } catch (error) {
      console.error('Failed to post job:', error);
    } finally {
      setPosting(false);
    }
  };

  const handleDelete = async (jobId) => {
    if (!confirm('Delete this job?')) return;
    try {
      await api.delete(`/jobs/${jobId}`);
      fetchMyJobs();
    } catch (error) {
      console.error('Failed to delete job:', error);
    }
  };

  if (loading) return <p style={{ padding: '32px' }}>Loading...</p>;

  return (
    <div style={{ padding: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Employer Dashboard</h2>
        <button onClick={() => setShowForm(!showForm)} style={{
          backgroundColor: '#639922', color: '#fff', border: 'none',
          padding: '10px 20px', borderRadius: '6px', cursor: 'pointer',
        }}>
          {showForm ? 'Cancel' : '+ Post a Job'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handlePostJob} style={{
          border: '1px solid #ddd', borderRadius: '8px', padding: '20px', marginBottom: '24px', maxWidth: '500px',
        }}>
          <input name="title" placeholder="Job title" value={formData.title} onChange={handleChange} required
            style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '6px', border: '1px solid #ddd' }} />
          <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} required
            style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '6px', border: '1px solid #ddd', minHeight: '80px' }} />
          <input name="category" placeholder="Category (e.g. Engineering)" value={formData.category} onChange={handleChange} required
            style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '6px', border: '1px solid #ddd' }} />
          <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} required
            style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '6px', border: '1px solid #ddd' }} />
          <input name="salaryRange" placeholder="Salary range (optional)" value={formData.salaryRange} onChange={handleChange}
            style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '6px', border: '1px solid #ddd' }} />
          <select name="jobType" value={formData.jobType} onChange={handleChange}
            style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '6px', border: '1px solid #ddd' }}>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="remote">Remote</option>
            <option value="internship">Internship</option>
          </select>
          <button type="submit" disabled={posting} style={{
            backgroundColor: '#185FA5', color: '#fff', border: 'none',
            padding: '10px 20px', borderRadius: '6px', cursor: 'pointer',
          }}>
            {posting ? 'Posting...' : 'Post Job'}
          </button>
        </form>
      )}

      <h3>Your Jobs</h3>
      {jobs.map((job) => (
        <div key={job._id} style={{
          border: '1px solid #ddd', borderRadius: '8px', padding: '16px', marginBottom: '12px',
        }}>
          <h4 style={{ margin: '0 0 8px' }}>{job.title}</h4>
          <p style={{ margin: '0 0 8px', color: '#555' }}>{job.location} · {job.jobType}</p>
          <div style={{ display: 'flex', gap: '16px' }}>
            <Link to={`/jobs/${job._id}`} style={{ color: '#185FA5' }}>View</Link>
            <Link to={`/employer/applicants/${job._id}`} style={{ color: '#185FA5' }}>View Applicants</Link>
            <button onClick={() => handleDelete(job._id)} style={{
              background: 'none', border: 'none', color: '#A32D2D', cursor: 'pointer', padding: 0,
            }}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default EmployerDashboard;