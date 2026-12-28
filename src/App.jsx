import { useState } from 'react'
import Stepper from './components/Stepper.jsx'
import PersonalInfo from './steps/PersonalInfo.jsx'
import './App.css'

const STEPS = ['Personal', 'Education', 'Employment', 'Skills', 'Documents', 'Review']

function App() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({})

  function handleNext(stepData) {
    setFormData((prev) => ({ ...prev, ...stepData }))
    setCurrentStep((prev) => prev + 1)
  }

  function handleBack() {
    setCurrentStep((prev) => prev - 1)
  }

  function renderStep() {
    if (currentStep === 0) {
      return <PersonalInfo data={formData} onNext={handleNext} />
    }
    return <p>Step {currentStep + 1}: {STEPS[currentStep]}</p>
  }

  return (
    <div className="onboarding-wrapper">
      <h1>Employee Onboarding</h1>
      <Stepper steps={STEPS} currentStep={currentStep} />
      <div className="form-card">
        {renderStep()}
      </div>
    </div>
  )
}

export default App
