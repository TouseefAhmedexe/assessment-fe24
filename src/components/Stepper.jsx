function Stepper({ steps, currentStep }) {
  return (
    <div className="stepper">
      {steps.map((label, index) => (
        <div key={index} className={`step ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'done' : ''}`}>
          <div className="step-circle">{index < currentStep ? '✓' : index + 1}</div>
          <span className="step-label">{label}</span>
          {index < steps.length - 1 && <div className="step-line"></div>}
        </div>
      ))}
    </div>
  )
}

export default Stepper
