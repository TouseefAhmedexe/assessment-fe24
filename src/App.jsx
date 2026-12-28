import { useState } from 'react'
import Stepper from './components/Stepper.jsx'
import PersonalInfo from './steps/PersonalInfo.jsx'
import Education from './steps/Education.jsx'
import Employment from './steps/Employment.jsx'
import Skills from './steps/Skills.jsx'
import Documents from './steps/Documents.jsx'
import Review from './steps/Review.jsx'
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

  function handleReset() {
    setFormData({})
    setCurrentStep(0)
  }

  function renderStep() {
    if (currentStep === 0) {
      return <PersonalInfo data={formData} onNext={handleNext} />
    }
    if (currentStep === 1) {
      return <Education data={formData} onNext={handleNext} onBack={handleBack} />
    }
    if (currentStep === 2) {
      return <Employment data={formData} onNext={handleNext} onBack={handleBack} />
    }
    if (currentStep === 3) {
      return <Skills data={formData} onNext={handleNext} onBack={handleBack} />
    }
    if (currentStep === 4) {
      return <Documents data={formData} onNext={handleNext} onBack={handleBack} />
    }
    if (currentStep === 5) {
      return <Review data={formData} onBack={handleBack} onReset={handleReset} />
    }
    return null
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
