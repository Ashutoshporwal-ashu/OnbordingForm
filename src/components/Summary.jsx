import React from 'react';
import useForm from '../context/FormContext';

function Summary() {
  const { formData, prevStep } = useForm();

  const handleDeploy = () => {
    alert("System Deployed! All the best for FAANG.");
  };

  return (
    <div>
      <div className="summary-box">
        <div className="summary-item">
          <span>Name:</span>
          <span className="summary-value">{formData.name || 'N/A'}</span>
        </div>
        <div className="summary-item">
          <span>Target:</span>
          <span className="summary-value">{formData.targetCompany || 'N/A'}</span>
        </div>
        <div className="summary-item">
          <span>Rating:</span>
          <span className="summary-value">{formData.rating || 'N/A'}</span>
        </div>
        <div className="summary-item">
          <span>Language:</span>
          <span className="summary-value">{formData.language || 'N/A'}</span>
        </div>
      </div>

      <div className="btn-container">
        <button className="btn-secondary" onClick={prevStep}>Edit Data</button>
        <button className="btn-primary" onClick={handleDeploy}>Deploy Profile</button>
      </div>
    </div>
  );
}

export default Summary;