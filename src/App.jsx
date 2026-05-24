import React, { useState } from 'react';
import { FormProvider } from './context/FormContext';
import StepOne from './components/StepOne';
import StepTwo from './components/StepTwo';
import Summary from './components/Summary';
import './App.css'; // CSS Import karna mat bhoolna!

function App() {
  const [formData, setFormData] = useState({
    name: '',
    targetCompany: '',
    rating: '',
    language: 'C++' // default value
  });
  
  const [step, setStep] = useState(1);

  // Tumhara wala optimized syntax 🔥
  const updateForm = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  return (
    <FormProvider value={{ formData, step, updateForm, nextStep, prevStep }}>
      <div className="oled-container">
        <h2 className="step-header">FAANG Prep // Step 0{step}</h2>
        
        {step === 1 && <StepOne />}
        {step === 2 && <StepTwo />}
        {step === 3 && <Summary />}
      </div>
    </FormProvider>
  );
}

export default App;