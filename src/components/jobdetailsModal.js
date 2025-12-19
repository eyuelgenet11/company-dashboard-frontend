// src/components/JobDetailsModal.js
import React, { useState } from 'react';

const Modal = ({ job, onClose, onUpdateStatus, onUploadAndSubmit }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // --- Styles (same as before) ---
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

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleUploadSubmit = async () => {
    if (!selectedFile) {
      alert('Please select the translated file to upload.');
      return;
    }
    setUploading(true);
    await onUploadAndSubmit(job.id, selectedFile);
    setUploading(false);
    onClose(); // Close modal on successful submission
  };

  const handleDownload = (fileName) => {
      alert(`Simulating download of source file: ${fileName}`);
  }

  const isUploadReady = job.status === 'In Progress';
  const isAwaitingApproval = job.status === 'Uploaded';
  const isAwaitingPayment = job.status === 'Approved';
  const isCompleted = job.status === 'Completed';

  return (
    <div style={modalStyle} onClick={onClose}>
      <div style={contentStyle} onClick={e => e.stopPropagation()}>
        <h2>Job: {job.title}</h2>
        <p>File to Translate: **{job.fileName}**</p>
        <p>File Status: **{job.status}**</p>
        <p>Payment Status: **{job.paymentStatus}**</p>
        
        <hr/>
        
        {/* --- Action Section --- */}
        <div>
          {/* Download Source File */}
          <button 
            className="btn btn-primary" 
            onClick={() => handleDownload(job.fileName)}
            style={{ marginRight: '10px' }}
          >
            Download Source File
          </button>

          {/* Mark as In Progress */}
          {job.status === 'New' && (
            <button 
              className="btn btn-success" 
              onClick={() => { onUpdateStatus(job.id, 'In Progress'); }}
            >
              Mark as 'In Progress'
            </button>
          )}

          {/* Upload and Submit Work Section */}
          {(isUploadReady || isAwaitingApproval) && (
            <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '15px', borderRadius: '4px' }}>
              <h4>Upload Completed Translation</h4>
              {job.status === 'In Progress' ? (
                <>
                  <input type="file" onChange={handleFileChange} />
                  <button 
                    className="btn btn-success" 
                    onClick={handleUploadSubmit}
                    disabled={uploading || !selectedFile}
                    style={{ marginLeft: '10px' }}
                  >
                    {uploading ? 'Submitting...' : 'Submit Work for Approval'}
                  </button>
                </>
              ) : (
                 <p style={{ color: '#6c757d', fontWeight: 'bold' }}>
                    **Awaiting Admin Approval.** The file is under review.
                 </p>
              )}
            </div>
          )}

          {/* Payment Status Messages */}
          {isAwaitingPayment && (
            <p style={{ color: '#17a2b8', fontWeight: 'bold', marginTop: '15px' }}>
              **Admin Approved.** Awaiting customer payment confirmation.
            </p>
          )}

          {isCompleted && (
            <p style={{ color: '#28a745', fontWeight: 'bold', marginTop: '15px' }}>
              **Job Fully Completed.** Payment received.
            </p>
          )}
        </div>

        <button 
          className="btn btn-danger" 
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