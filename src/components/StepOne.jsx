import React from 'react';
import useForm from '../context/FormContext';

function StepOne() {
  const { formData, updateForm, nextStep } = useForm();

  return (
    <div>
      <div className="input-group">
        <label>Operator Name</label>
        <input 
          type="text" 
          placeholder="Enter your name"
          value={formData.name} 
          onChange={(e) => updateForm('name', e.target.value)} 
        />
      </div>

      <div className="input-group">
        <label>Target Company</label>
        <input 
          type="text" 
          placeholder="e.g. Google, Microsoft"
          value={formData.targetCompany} 
          onChange={(e) => updateForm('targetCompany', e.target.value)} 
        />
      </div>

      <div className="btn-container">
        <button className="btn-primary" onClick={nextStep}>Initialize</button>
      </div>
    </div>
  );
}

export default StepOne;