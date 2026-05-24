import React from 'react';
import useForm from '../context/FormContext';

function StepTwo() {
  const { formData, updateForm, nextStep, prevStep } = useForm();

  return (
    <div>
      <div className="input-group">
        <label>Current Rating</label>
        <input 
          type="number" 
          placeholder="e.g. 1700"
          value={formData.rating} 
          onChange={(e) => updateForm('rating', e.target.value)} 
        />
      </div>

      <div className="input-group">
        <label>Primary Weapon (Language)</label>
        <select 
          value={formData.language} 
          onChange={(e) => updateForm('language', e.target.value)}
        >
          <option value="C++">C++</option>
          <option value="Java">Java</option>
          <option value="JavaScript">JavaScript</option>
          <option value="Python">Python</option>
        </select>
      </div>

      <div className="btn-container">
        <button className="btn-secondary" onClick={prevStep}>Go Back</button>
        <button className="btn-primary" onClick={nextStep}>Review Specs</button>
      </div>
    </div>
  );
}

export default StepTwo;