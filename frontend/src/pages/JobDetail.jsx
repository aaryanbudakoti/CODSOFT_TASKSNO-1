import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [resumeFile, setResumeFile] = useState(null);
  const [applyStatus, setApplyStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data);
      } catch (error) {
        console.error('Failed to fetch job:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!resumeFile) {
      setApplyStatus('Please select a resume file.');
      return;
    }

    setSubmitting(true);
    setApplyStatus('');

    const formData = new FormData();
    formData.append('resume', resumeFile);

    try {
      await api.post(`/applications/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setApplyStatus('Application submitted successfully!');
    } catch (error) {
      setApplyStatus(error.response?.data?.message || 'Failed to apply.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p style={{ padding: '32px' }}>Loading...</p>;
  if (!job) return <p style={{ padding: '32px' }}>Job not found.</p>;

  return (
    <div style={{ padding: '32px', maxWidth: '700px' }}>
      <h2 style={{ margin: '0 0 8px' }}>{job.title}</h2>
      <p style={{ color: '#555', margin: '0 0 4px' }}>
        {job.location} · {job.jobType}
      </p>
      <p style={{ color: '#555', margin: '0 0 16px' }}>
        Posted by {job.postedBy?.companyName || job.postedBy?.name}
      </p>
      {job.salaryRange && (
        <p style={{ margin: '0 0 16px', fontWeight: 500 }}>{job.salaryRange}</p>
      )}
      <p style={{ margin: '0 0 24px', lineHeight: '1.6' }}>{job.description}</p>

      {!user && <p>Please <a href="/login">log in</a> as a candidate to apply.</p>}

      {user && user.role === 'candidate' && (
        <form onSubmit={handleApply}>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setResumeFile(e.target.files[0])}
            style={{ marginBottom: '12px', display: 'block' }}
          />
          <button
            type="submit"
            disabled={submitting}
            style={{
              backgroundColor: '#639922',
              color: '#fff',
              border: 'none',
              padding: '12px 28px',
              borderRadius: '6px',
              fontWeight: 500,
              cursor: submitting ? 'not-allowed' : 'pointer',
            }}
          >
            {submitting ? 'Submitting...' : 'Apply Now'}
          </button>
          {applyStatus && <p style={{ marginTop: '12px' }}>{applyStatus}</p>}
        </form>
      )}

      {user && user.role === 'employer' && (
        <p style={{ color: '#888' }}>Employers cannot apply to jobs.</p>
      )}
    </div>
  );
}

export default JobDetail;