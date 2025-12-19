// src/components/AcceptedJobCard.js (For Uploads page)
import React from 'react';

const AcceptedJobCard = ({ job, onViewDetails }) => {
  
  // --- Status and Color Mapping ---
  const statusColors = {
    'In Progress': '#ffc107',         
    'Waiting for Approval': '#6c757d',
    'Rejected': '#dc3545',            // <--- NEW COLOR: Red
    'Approved': '#17a2b8',            
    'Completed': '#28a745',     
  };
  const paymentColors = {
      'Pending': '#dc3545', 
      'Completed': '#28a745', 
  };
  // ... (statusChipStyle function remains the same)
  const statusChipStyle = (statusMap, currentStatus) => ({
    padding: '3px 8px',
    borderRadius: '12px',
    fontSize: '0.8em',
    fontWeight: 'bold',
    color: 'white',
    backgroundColor: statusMap[currentStatus] || '#999',
    marginLeft: '10px',
    marginRight: '5px',
    display: 'inline-block',
  });

  return (
    <div className="card" style={{ 
      backgroundColor: 'white', 
      // Use statusColors for the border
      borderLeft: `5px solid ${statusColors[job.status] || '#999'}`, 
      padding: '15px', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)', 
      marginBottom: '15px',
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      
      <div>
        <h3>
            {job.title}
            <span style={statusChipStyle(statusColors, job.status)}>
              File Status: {job.status}
            </span>
            <span style={statusChipStyle(paymentColors, job.paymentStatus)}>
              Payment: {job.paymentStatus}
            </span>
        </h3>
        <p>
            Source File: **{job.fileName}** | 
            Customer: **{job.customerName}**
        </p>
      </div>

      <button className="btn btn-primary" onClick={() => onViewDetails(job)}>
        View Details
      </button>

    </div>
  );
};

export default AcceptedJobCard;