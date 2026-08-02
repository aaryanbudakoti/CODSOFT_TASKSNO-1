import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function CandidateDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await api.get('/applications/my');
        setApplications(res.data);
      } catch (error) {
        console.error('Failed to fetch applications:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  const statusBadge = {
    pending: 'badge-warning',
    reviewed: 'badge-primary',
    accepted: 'badge-accent',
    rejected: 'badge-danger',
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '48px 24px' }}>
        <h2 style={{ marginBottom: '24px' }}>My Applications</h2>
        {[1, 2].map((i) => (
          <div key={i} className="skeleton" style={{ height: '110px', marginBottom: '16px' }} />
        ))}
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '48px 24px' }}>
      <h2 style={{ marginBottom: '4px' }}>My Applications</h2>
      <p style={{ marginBottom: '32px' }}>
        {applications.length} {applications.length === 1 ? 'application' : 'applications'} submitted
      </p>

      {applications.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: '48px' }}>
          <p style={{ marginBottom: '16px' }}>You haven't applied to any jobs yet.</p>
          <Link to="/jobs" className="btn btn-primary">Browse jobs</Link>
        </div>
      )}

      {applications.map((app) => (
        <div key={app._id} className="card card-hover" style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', marginBottom: '10px' }}>
            <div>
              <h3 style={{ marginBottom: '4px' }}>{app.job?.title || 'Job no longer available'}</h3>
              {app.job && (
                <p style={{ fontSize: '13.5px' }}>{app.job.location} · {app.job.jobType}</p>
              )}
            </div>
            <span className={`badge ${statusBadge[app.status]}`}>{app.status}</span>
          </div>
          {app.job && (
            <Link to={`/jobs/${app.job._id}`} className="btn btn-outline btn-sm">
              View job
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}

export default CandidateDashboard;