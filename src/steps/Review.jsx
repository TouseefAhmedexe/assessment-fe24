import { useState } from 'react'
import { submitForm } from '../services/submitForm.js'

const DEGREE_LABELS = {
  high_school: 'High School',
  associate: 'Associate',
  bachelor: 'Bachelor',
  master: 'Master',
  phd: 'PhD',
}

const EMPLOYMENT_LABELS = {
  full_time: 'Full Time',
  part_time: 'Part Time',
  self_employed: 'Self Employed',
  unemployed: 'Unemployed',
  student: 'Student',
}

function ReviewRow({ label, value }) {
  if (!value) return null
  return (
    <div className="review-row">
      <span className="review-label">{label}</span>
      <span className="review-value">{value}</span>
    </div>
  )
}

function ReviewSection({ title, children }) {
  return (
    <div className="review-section">
      <h3>{title}</h3>
      {children}
    </div>
  )
}

function Review({ data, onBack, onReset }) {
  const [status, setStatus] = useState('idle')
  const [serverMessage, setServerMessage] = useState('')

  async function handleSubmit() {
    setStatus('submitting')
    setServerMessage('')
    try {
      const result = await submitForm(data)
      setStatus('success')
      setServerMessage(result.message)
    } catch (err) {
      setStatus('error')
      setServerMessage(err.message)
    }
  }

  if (status === 'success') {
    return (
      <div className="submission-result success">
        <div className="result-icon">✓</div>
        <h2>Submission Successful</h2>
        <p>{serverMessage}</p>
        <button type="button" className="btn-next" onClick={onReset}>
          Start Over
        </button>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="submission-result error-result">
        <div className="result-icon">✕</div>
        <h2>Submission Failed</h2>
        <p>{serverMessage}</p>
        <div className="form-nav">
          <button type="button" className="btn-back" onClick={() => setStatus('idle')}>
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h2>Review Your Information</h2>

      <ReviewSection title="Personal Information">
        <ReviewRow label="Full Name" value={`${data.firstName || ''} ${data.lastName || ''}`.trim()} />
        <ReviewRow label="Email" value={data.email} />
        <ReviewRow label="Phone" value={data.phone} />
        <ReviewRow label="Date of Birth" value={data.dateOfBirth} />
        <ReviewRow label="Gender" value={data.gender} />
        <ReviewRow label="Address" value={data.address} />
        <ReviewRow label="City" value={data.city} />
        <ReviewRow label="Country" value={data.country} />
      </ReviewSection>

      <ReviewSection title="Education">
        {data.degrees && data.degrees.map((deg, i) => (
          <div key={i} className="review-sub-entry">
            <ReviewRow label="Level" value={DEGREE_LABELS[deg.level] || deg.level} />
            <ReviewRow label="Field" value={deg.field} />
            <ReviewRow label="Institution" value={deg.institution} />
            <ReviewRow label="Graduation Year" value={deg.graduationYear} />
          </div>
        ))}
      </ReviewSection>

      <ReviewSection title="Employment">
        <ReviewRow label="Type" value={EMPLOYMENT_LABELS[data.employmentType] || data.employmentType} />
        <ReviewRow label="Job Title" value={data.jobTitle} />
        <ReviewRow label="Company" value={data.company} />
        <ReviewRow label="Start Date" value={data.startDate} />
        <ReviewRow label="Business Name" value={data.businessName} />
        <ReviewRow label="Years of Experience" value={data.yearsOfExperience} />
      </ReviewSection>

      <ReviewSection title="Skills">
        {data.skills && data.skills.length > 0 ? (
          <div className="review-skills">
            {data.skills.map((skill) => (
              <span key={skill} className="skill-tag">{skill}</span>
            ))}
          </div>
        ) : (
          <p className="review-empty">No skills selected</p>
        )}
      </ReviewSection>

      <ReviewSection title="Documents">
        <ReviewRow label="Resume" value={data.resumeName || 'Not uploaded'} />
        <ReviewRow label="ID Proof" value={data.idProofName || 'Not uploaded'} />
        <ReviewRow label="Certificate" value={data.certificateName || 'Not provided'} />
      </ReviewSection>

      <div className="form-nav">
        <button type="button" className="btn-back" onClick={onBack}>
          Back
        </button>
        <button
          type="button"
          className="btn-next"
          onClick={handleSubmit}
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? 'Submitting...' : 'Submit'}
        </button>
      </div>
    </div>
  )
}

export default Review
