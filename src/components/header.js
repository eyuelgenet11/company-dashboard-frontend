// src/components/Header.js (Updated to include navigation links)
import React from 'react';
import { Link } from 'react-router-dom'; // <--- Required for navigation

const Header = ({ companyName, onLogout }) => {
  const headerStyle = {
    backgroundColor: '#343a40',
    color: 'white',
    padding: '10px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const navStyle = {
    display: 'flex',
    gap: '20px',
    // Ensures nav links are visible between the title and user info
    flexGrow: 1, 
    marginLeft: '30px', 
  };
  
  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontWeight: 'bold',
    padding: '5px 0',
    transition: 'color 0.2s',
  };
  
  // Add hover effect via inline styles for simplicity
  const linkHoverStyle = {
      color: '#007bff',
  };

  return (
    <header style={headerStyle}>
      <h1 style={{ margin: 0, fontSize: '1.5em' }}>Translation Dashboard</h1>
      
      {/* Navigation Section */}
      <div style={navStyle}>
        <Link 
          to="/jobs" 
          style={linkStyle}
        >
          Available Jobs
        </Link>
        <Link 
          to="/uploads" 
          style={linkStyle}
        >
          Uploads & Status
        </Link>
      </div>

      {/* User Info and Logout Section */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span>Logged in as: **{companyName}**</span>
        <button className="btn btn-danger" style={{ marginLeft: '15px' }} onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;