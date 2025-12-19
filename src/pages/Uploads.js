// src/pages/Uploads.js
import React, { useState, useEffect, useCallback } from 'react';
import AcceptedJobCard from '../components/AcceptedJobCard';
import AcceptedJobDetailsModal from '../components/AcceptedJobDetailsModal';
import { fetchJobs, uploadAndSubmitTranslation } from '../services/api';

const Uploads = () => {
  const [acceptedJobs, setAcceptedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null); 

  // Status sorting order
  const sortJobs = (data) => {
    const order = { 
      'Rejected': 0, 
      'In Progress': 1, 
      'Waiting for Approval': 2, 
      'Approved': 3,
      'Completed': 4 
    };
    return data.sort((a, b) => order[a.status] - order[b.status]);
  };

  const loadJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchJobs();
      setAcceptedJobs(sortJobs(data.acceptedJobs));
    } catch (e) {
      setError('Failed to fetch accepted jobs.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  // Filter and prioritize the job available for submission (KEPT for functional logic)
  const jobsToUpload = acceptedJobs.filter(j => j.status === 'In Progress' || j.status === 'Rejected');
  const jobToSubmit = jobsToUpload.length > 0 ? jobsToUpload[0] : null; 
  
  const handleUploadSubmit = async () => {
    // We check for the highest priority job internally
    if (!jobToSubmit) { 
        alert('There is no active job available to submit the file against.');
        return;
    }
    if (!selectedFile) {
      alert('Please select the translated file.');
      return;
    }
    
    setUploading(true);
    // Use the ID of the automatically determined highest priority job
    const result = await uploadAndSubmitTranslation(jobToSubmit.id, selectedFile); 
    
    if (result.success) {
      alert(result.message);
      // Reset file input
      setSelectedFile(null);
      // Force refresh of the job list to update status
      loadJobs(); 
    } else {
      alert(`Error submitting translation: ${result.message}`);
    }
    setUploading(false);
  };

  if (loading) return <div className="container">Loading accepted jobs...</div>;
  if (error) return <div className="container" style={{ color: 'red' }}>Error: {error}</div>;

  return (
    <div className="container">
      <h2>Uploads & Job Status Tracking</h2>
      <p>Track the status of files you have accepted, and submit the finished work here.</p>

      {/* Centralized Upload Section (Simplified) */}
      <div style={{ 
          border: '2px solid #007bff', 
          padding: '20px', 
          borderRadius: '8px', 
          marginBottom: '30px',
          backgroundColor: '#e9f7ff' 
      }}>
          <h4>Submit Translated Work</h4>
          
          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
              
              <label htmlFor="file-upload">Choose File:</label>
              <input 
                  type="file" 
                  id="file-upload"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                  // Reset input value when selectedFile is null to allow re-upload
                  value={selectedFile ? undefined : ''} 
                  disabled={!jobToSubmit} // Disable if no job is available to target
              />
              
              <button 
                  className="btn btn-success" 
                  onClick={handleUploadSubmit}
                  // Disabled if uploading, no file selected, or no job available
                  disabled={uploading || !selectedFile || !jobToSubmit} 
              >
                  {uploading ? 'Submitting...' : 'Submit Work'}
              </button>

              <button className="btn btn-primary" onClick={loadJobs} style={{ marginLeft: 'auto' }}>
                  Refresh Status
              </button>
          </div>
          
          {selectedFile && (
              <p style={{ marginTop: '10px', fontSize: '0.9em', color: '#333' }}>
                  File selected: **{selectedFile.name}**
              </p>
          )}

          {/* This conditional block replaces the removed dynamic text with a static placeholder */}
          {!jobToSubmit && (
              <p style={{ color: '#dc3545', fontWeight: 'bold', marginTop: '10px' }}>
                  *You must first accept a job from the "Available Jobs" section to begin work.*
              </p>
          )}
      </div>

      {/* Accepted Jobs List */}
      <h3>Tracked Jobs</h3>
      <div className="job-list">
        {acceptedJobs.length === 0 ? (
          <p>You have not accepted any jobs yet.</p>
        ) : (
          acceptedJobs.map(job => (
            <AcceptedJobCard 
              key={job.id} 
              job={job} 
              onViewDetails={setSelectedJob} 
            />
          ))
        )}
      </div>

      {/* Details Modal */}
      {selectedJob && (
          <AcceptedJobDetailsModal
              job={selectedJob}
              onClose={() => setSelectedJob(null)}
          />
      )}
    </div>
  );
};

export default Uploads;