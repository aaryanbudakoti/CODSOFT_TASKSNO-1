import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function JobListings() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');

  const fetchJobs = async (params = {}) => {
    setLoading(true);
    try {
      const res = await api.get('/jobs', { params });
      setJobs(res.data);
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = {};
    if (keyword) params.keyword = keyword;
    if (location) params.location = location;
    if (category) params.category = category;
    fetchJobs(params);
  };

  const handleClear = () => {
    setKeyword('');
    setLocation('');
    setCategory('');
    fetchJobs();
  };

  const hasActiveFilters = keyword || location || category;

  return (
    <div className="container" style={{ padding: '48px 24px' }}>
      <h2 style={{ marginBottom: '8px' }}>Job Listings</h2>
      <p style={{ marginBottom: '24px' }}>{jobs.length} open roles</p>

      <form onSubmit={handleSearch} className="card" style={{
        display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px', alignItems: 'flex-end',
      }}>
        <div style={{ flex: '2', minWidth: '180px' }}>
          <label className="field-label">Keyword</label>
          <input
            className="input"
            style={{ marginBottom: 0 }}
            placeholder="Job title..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
        <div style={{ flex: '1', minWidth: '140px' }}>
          <label className="field-label">Location</label>
          <input
            className="input"
            style={{ marginBottom: 0 }}
            placeholder="City..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
        <div style={{ flex: '1', minWidth: '140px' }}>
          <label className="field-label">Category</label>
          <input
            className="input"
            style={{ marginBottom: 0 }}
            placeholder="Engineering..."
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">Search</button>
        {hasActiveFilters && (
          <button type="button" onClick={handleClear} className="btn btn-outline">
            Clear
          </button>
        )}
      </form>

      {loading && (
        <>
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton" style={{ height: '120px', marginBottom: '16px' }} />
          ))}
        </>
      )}

      {!loading && jobs.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: '48px' }}>
          <p style={{ fontSize: '15px' }}>No jobs match your search. Try different filters.</p>
        </div>
      )}

      {!loading && jobs.map((job) => (
        <div key={job._id} className="card card-hover" style={{
          display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '16px',
        }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '10px',
            background: 'var(--primary)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', fontWeight: 600, flexShrink: 0,
          }}>
            {(job.postedBy?.companyName || job.postedBy?.name || 'J')[0].toUpperCase()}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
              <div>
                <h3 style={{ marginBottom: '4px' }}>{job.title}</h3>
                <p style={{ fontSize: '13.5px', marginBottom: '10px' }}>
                  {job.postedBy?.companyName || job.postedBy?.name} · {job.location}
                </p>
              </div>
              <Link to={`/jobs/${job._id}`} className="btn btn-outline btn-sm" style={{ flexShrink: 0 }}>
                View details
              </Link>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span className="badge badge-primary">{job.jobType}</span>
              <span className="badge badge-accent">{job.category}</span>
              {job.salaryRange && <span className="badge badge-warning">{job.salaryRange}</span>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default JobListings;