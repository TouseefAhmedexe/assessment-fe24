import { useState } from 'react'
import Stepper from './components/Stepper.jsx'
import './App.css'

const STEPS = ['Personal', 'Education', 'Employment', 'Skills', 'Documents', 'Review']

function App() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <div className="onboarding-wrapper">
      <h1>Employee Onboarding</h1>
      <Stepper steps={STEPS} currentStep={currentStep} />
      <div className="form-card">
        <p>Step {currentStep + 1}: {STEPS[currentStep]}</p>
      </div>
    </div>
  )
}

export default App
