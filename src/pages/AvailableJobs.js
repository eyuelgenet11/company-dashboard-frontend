// src/pages/AvailableJobs.js
import React, { useState, useEffect, useCallback } from 'react';
import JobCard from '../components/JobCard';
import { fetchJobs, claimJob } from '../services/api';

const AvailableJobs = () => {
  const [availableJobs, setAvailableJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchJobs();
      setAvailableJobs(data.availableJobs);
    } catch (e) {
      setError('Failed to fetch available jobs.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  const handleAcceptJob = async (jobId) => {
    if (!window.confirm("Are you sure you want to accept this job?")) return;
    
    // 1. Claim the job on the backend
    const result = await claimJob(jobId);
    
    if (result.success) {
        alert(result.message);
        
        // 2. Simulate download (redirect to a link handled by backend)
        // window.location.href = `/api/jobs/${jobId}/download-source`;
        alert(`Simulating download of source file for job ${jobId}.`);
        
        // 3. Remove from the available list and refresh
        loadJobs(); 
    } else {
        alert(`Error accepting job: ${result.message}`);
    }
  };

  if (loading) return <div className="container">Loading available jobs...</div>;
  if (error) return <div className="container" style={{ color: 'red' }}>Error: {error}</div>;

  return (
    <div className="container">
      <h2>Available Translation Jobs</h2>
      <p>These are jobs available to be claimed by your company.</p>
      
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '15px' }}>
          <button className="btn btn-primary" onClick={loadJobs}>Refresh Jobs List</button>
      </div>

      <div className="job-list">
        {availableJobs.length === 0 ? (
          <p>🎉 No translation jobs are currently available. Check back soon!</p>
        ) : (
          availableJobs.map(job => (
            <JobCard 
              key={job.id} 
              job={job} 
              onAccept={handleAcceptJob}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default AvailableJobs;