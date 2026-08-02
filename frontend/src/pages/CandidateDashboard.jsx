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

  const statusColor = {
    pending: '#BA7517',
    reviewed: '#185FA5',
    accepted: '#3B6D11',
    rejected: '#A32D2D',
  };

  if (loading) return <p style={{ padding: '32px' }}>Loading...</p>;

  return (
    <div style={{ padding: '32px' }}>
      <h2>My Applications</h2>
      {applications.length === 0 && <p>You haven't applied to any jobs yet.</p>}
      {applications.map((app) => (
        <div key={app._id} style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '12px',
        }}>
          <h3 style={{ margin: '0 0 8px' }}>{app.job?.title || 'Job no longer available'}</h3>
          {app.job && (
            <p style={{ margin: '0 0 8px', color: '#555' }}>
              {app.job.location} · {app.job.jobType}
            </p>
          )}
          <p style={{ margin: '0 0 8px' }}>
            Status: <span style={{ color: statusColor[app.status], fontWeight: 500 }}>
              {app.status}
            </span>
          </p>
          {app.job && (
            <Link to={`/jobs/${app.job._id}`} style={{ color: '#185FA5' }}>
              View job →
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}

export default CandidateDashboard;