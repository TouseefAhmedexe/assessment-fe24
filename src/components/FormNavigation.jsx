function FormNavigation({ currentStep, totalSteps, onBack, isSubmitting }) {
  const isFirst = currentStep === 0
  const isLast = currentStep === totalSteps - 1

  return (
    <div className="form-nav">
      {!isFirst && (
        <button type="button" className="btn-back" onClick={onBack}>
          Back
        </button>
      )}
      <button type="submit" className="btn-next" disabled={isSubmitting}>
        {isLast ? (isSubmitting ? 'Submitting...' : 'Submit') : 'Next'}
      </button>
    </div>
  )
}

export default FormNavigation
