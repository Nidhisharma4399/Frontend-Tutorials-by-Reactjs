import React from 'react';
import './App.css';

export default function NoPage() {
  return (
    <div className="error-container text-center mt-5">
      <div className="error-code text-primary fw-bold display-1">404</div>
      <div className="error-message fs-3 mb-2">Oops! Page Not Found</div>
      <p className="text-muted">The page you're looking for doesn't exist or has been moved.</p>
      <link to="/Homepage" className="btn btn-primary mt-3">Go to Homepage</link>
    </div>
  );
}
