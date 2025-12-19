
import React from 'react';

const JobCard = ({ job, onAccept }) => {
  const cardStyle = {
    backgroundColor: 'white',
    borderLeft: '5px solid #007bff', // All are available
    padding: '15px',
    borderRadius: '4px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    marginBottom: '15px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const infoStyle = { flexGrow: 1 };
  const date = new Date(job.uploadedAt).toLocaleDateString();

  return (
    <div style={cardStyle}>
      <div style={infoStyle}>
        <h3>{job.title}</h3>
        <p>
          From: **{job.sourceLang}** to **{job.targetLang}** | 
          File: **{job.fileName}** | 
          Customer: **{job.customerName}**
        </p>
      </div>
      <div>
        <button className="btn btn-success" onClick={() => onAccept(job.id)}>
          Accept & Download
        </button>
      </div>
    </div>
  );
};

export default JobCard;