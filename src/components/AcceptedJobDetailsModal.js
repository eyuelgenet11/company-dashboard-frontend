// src/components/AcceptedJobDetailsModal.js
import React from 'react';

const Modal = ({ job, onClose }) => {
  // --- Styles (simplified) ---
  const modalStyle = {
    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex', justifyContent: 'center',
    alignItems: 'center', zIndex: 1000,
  };
  const contentStyle = {
    backgroundColor: 'white', padding: '30px', borderRadius: '8px',
    minWidth: '400px', maxWidth: '600px', position: 'relative',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
  };
  // --- End Styles ---

  const handleDownloadSource = (fileName) => {
      alert(`Simulating download of original source file: ${fileName}`);
  }
  
  const handleAcknowledge = () => {
      alert(`Rejection for job ${job.title} acknowledged. Please proceed to the main screen to upload the revised file.`);
      onClose();
  }

  // --- NEW LOGIC: Determine if download buttons should be visible ---
  const showDownloads = job.status !== 'Rejected';
  // --- END NEW LOGIC ---

  return (
    <div style={modalStyle} onClick={onClose}>
      <div style={contentStyle} onClick={e => e.stopPropagation()}>
        <h2>Job Details: {job.title}</h2>
        <p>Customer: **{job.customerName}**</p>
        <p>Source Language: **{job.sourceLang}**</p>
        <p>Target Language: **{job.targetLang}**</p>
        <p>Original File: **{job.fileName}**</p>
        
        <hr/>
        
        <h4>Current Status Timeline</h4>
        <p>File Status: **{job.status}**</p>
        <p>Payment Status: **{job.paymentStatus}**</p>
        
        {/* REJECTION ACKNOWLEDGEMENT SECTION (Remains the same) */}
        {job.status === 'Rejected' && (
            <div style={{ border: '1px solid #dc3545', padding: '15px', borderRadius: '4px', marginTop: '15px', marginBottom: '15px', backgroundColor: '#f8d7da', color: '#721c24' }}>
                <h5>‼️ Document Rejected - Action Required ‼️</h5>
                <p>
                    **Admin Reason for Rejection:** {job.rejectionReason || 'No specific reason provided.'}
                </p>
                <button 
                    className="btn btn-danger" 
                    style={{ marginTop: '10px' }}
                    onClick={handleAcknowledge}
                >
                    Acknowledge Rejection and Start Rework
                </button>
            </div>
        )}
        
        {/* Download Buttons Section */}
        <div style={{ marginTop: '20px' }}>
            
            {/* Download Original File - HIDDEN if Rejected */}
            {showDownloads && (
                <button 
                    className="btn btn-primary" 
                    onClick={() => handleDownloadSource(job.fileName)}
                >
                    Download Original File
                </button>
            )}
            
            {/* Download Submitted Translation - HIDDEN if Rejected or In Progress/Available */}
            {showDownloads && job.status !== 'In Progress' && job.status !== 'Available' && (
                <button 
                    className="btn btn-success" 
                    style={{ marginLeft: '10px' }}
                    onClick={() => alert('Simulating submitted file download...')}
                >
                    Download Submitted Translation
                </button>
            )}
            
            {/* Fallback space if downloads are hidden */}
            {!showDownloads && (
                <p style={{ color: '#dc3545', fontStyle: 'italic', margin: 0 }}>
                    Downloads disabled while the document is in the Rejected status.
                </p>
            )}
        </div>

        <button 
          className="btn btn-secondary" 
          onClick={onClose} 
          style={{ position: 'absolute', top: '10px', right: '10px' }}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default Modal;