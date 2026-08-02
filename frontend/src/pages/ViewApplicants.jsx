import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

function ViewApplicants() {
  const { jobId } = useParams();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplicants = async () => {
    try {
      const res = await api.get(`/applications/job/${jobId}`);
      setApplications(res.data);
    } catch (error) {
      console.error('Failed to fetch applicants:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicants();
  }, [jobId]);

  const handleStatusChange = async (appId, status) => {
    try {
      await api.put(`/applications/${appId}/status`, { status });
      fetchApplicants();
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const statusColor = {
    pending: '#BA7517',
    reviewed: '#185FA5',
    accepted: '#3B6D11',
    rejected: '#A32D2D',
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: '32px' }}>
      <h2>Applicants</h2>
      {applications.length === 0 && <p>No applications yet.</p>}
      {applications.map((app) => (
        <div key={app._id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', marginBottom: '12px' }}>
          <h4>{app.candidate?.name}</h4>
          <p>{app.candidate?.email}</p>
          <p>Status: {app.status}</p>
          <a href={`http://localhost:5000${app.resumeUrl}`} target="_blank" rel="noopener noreferrer">
            View Resume
          </a>
          <div style={{ marginTop: '10px' }}>
            <button onClick={() => handleStatusChange(app._id, 'accepted')}>Accept</button>
            <button onClick={() => handleStatusChange(app._id, 'rejected')}>Reject</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ViewApplicants;