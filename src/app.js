// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AvailableJobs from './pages/AvailableJobs'; // <<-- New Import
import Uploads from './pages/Uploads';             // <<-- New Import
import Login from './pages/login';
import Header from './components/header';

function App() {
  const [authToken, setAuthToken] = useState(localStorage.getItem('authToken'));
  const [companyName, setCompanyName] = useState(localStorage.getItem('companyName') || 'Translation Company');

  const handleLoginSuccess = (token, company) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('companyName', company);
    setAuthToken(token);
    setCompanyName(company);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('companyName');
    setAuthToken(null);
    setCompanyName(null);
  };

  // Render Logic
  if (!authToken) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // Render dashboard structure with routing
  return (
    <Router>
      <div className="App">
        <Header companyName={companyName} onLogout={handleLogout} />
        <main>
          <Routes>
            <Route path="/jobs" element={<AvailableJobs />} />
            <Route path="/uploads" element={<Uploads />} />
            {/* Redirect root path to /jobs when authenticated */}
            <Route path="*" element={<Navigate to="/jobs" />} /> 
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;