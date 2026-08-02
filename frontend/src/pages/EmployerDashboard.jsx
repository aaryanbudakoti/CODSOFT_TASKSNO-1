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
    if (!confirm('Delete this job? This cannot be undone.')) return;
    try {
      await api.delete(`/jobs/${jobId}`);
      fetchMyJobs();
    } catch (error) {
      console.error('Failed to delete job:', error);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '48px 24px' }}>
        <h2 style={{ marginBottom: '24px' }}>Employer Dashboard</h2>
        {[1, 2].map((i) => (
          <div key={i} className="skeleton" style={{ height: '110px', marginBottom: '16px' }} />
        ))}
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '48px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
        <div>
          <h2 style={{ marginBottom: '4px' }}>Employer Dashboard</h2>
          <p>{jobs.length} {jobs.length === 1 ? 'job' : 'jobs'} posted</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn btn-accent">
          {showForm ? 'Cancel' : '+ Post a job'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handlePostJob} className="card" style={{ marginBottom: '28px', maxWidth: '520px' }}>
          <label className="field-label">Job title</label>
          <input name="title" className="input" placeholder="e.g. Frontend Developer" value={formData.title} onChange={handleChange} required />

          <label className="field-label">Description</label>
          <textarea name="description" className="input" placeholder="Role responsibilities..." value={formData.description} onChange={handleChange} required style={{ minHeight: '90px', resize: 'vertical' }} />

          <label className="field-label">Category</label>
          <input name="category" className="input" placeholder="e.g. Engineering" value={formData.category} onChange={handleChange} required />

          <label className="field-label">Location</label>
          <input name="location" className="input" placeholder="e.g. Bangalore" value={formData.location} onChange={handleChange} required />

          <label className="field-label">Salary range (optional)</label>
          <input name="salaryRange" className="input" placeholder="e.g. 6-10 LPA" value={formData.salaryRange} onChange={handleChange} />

          <label className="field-label">Job type</label>
          <select name="jobType" className="input" value={formData.jobType} onChange={handleChange}>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="remote">Remote</option>
            <option value="internship">Internship</option>
          </select>

          <button type="submit" disabled={posting} className="btn btn-primary" style={{ width: '100%', marginTop: '4px' }}>
            {posting ? 'Posting...' : 'Post job'}
          </button>
        </form>
      )}

      {jobs.length === 0 && !showForm && (
        <div className="card" style={{ textAlign: 'center', padding: '48px' }}>
          <p style={{ marginBottom: '16px' }}>You haven't posted any jobs yet.</p>
          <button onClick={() => setShowForm(true)} className="btn btn-accent">+ Post a job</button>
        </div>
      )}

      {jobs.map((job) => (
        <div key={job._id} className="card card-hover" style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', marginBottom: '12px' }}>
            <div>
              <h3 style={{ marginBottom: '4px' }}>{job.title}</h3>
              <p style={{ fontSize: '13.5px', marginBottom: '10px' }}>{job.location}</p>
              <span className="badge badge-primary">{job.jobType}</span>
            </div>
            <button onClick={() => handleDelete(job._id)} className="btn-ghost" style={{ fontSize: '13px' }}>
              Delete
            </button>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Link to={`/jobs/${job._id}`} className="btn btn-outline btn-sm">View</Link>
            <Link to={`/employer/applicants/${job._id}`} className="btn btn-outline btn-sm">View applicants</Link>
          </div>
        </div>
      ))}
    </div>
  );
}

export default EmployerDashboard;