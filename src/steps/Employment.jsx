import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { employmentSchema } from '../schemas/employmentSchema.js'
import FormNavigation from '../components/FormNavigation.jsx'

function Employment({ data, onNext, onBack }) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(employmentSchema),
    defaultValues: {
      employmentType: data.employmentType || '',
      jobTitle: data.jobTitle || '',
      company: data.company || '',
      startDate: data.startDate || '',
      businessName: data.businessName || '',
      yearsOfExperience: data.yearsOfExperience || '',
    },
  })

  const employmentType = useWatch({ control, name: 'employmentType' })
  const isEmployed = ['full_time', 'part_time', 'self_employed'].includes(employmentType)
  const isSelfEmployed = employmentType === 'self_employed'

  return (
    <form onSubmit={handleSubmit(onNext)}>
      <h2>Employment Information</h2>

      <div className="form-row">
        <div className="field">
          <label htmlFor="employmentType">Employment Type</label>
          <select id="employmentType" {...register('employmentType')}>
            <option value="">Select type</option>
            <option value="full_time">Full Time</option>
            <option value="part_time">Part Time</option>
            <option value="self_employed">Self Employed</option>
            <option value="unemployed">Unemployed</option>
            <option value="student">Student</option>
          </select>
          {errors.employmentType && (
            <span className="error">{errors.employmentType.message}</span>
          )}
        </div>
        <div className="field">
          <label htmlFor="yearsOfExperience">Years of Experience</label>
          <input id="yearsOfExperience" type="number" min="0" {...register('yearsOfExperience')} />
          {errors.yearsOfExperience && (
            <span className="error">{errors.yearsOfExperience.message}</span>
          )}
        </div>
      </div>

      {isEmployed && (
        <>
          <div className="form-row">
            <div className="field">
              <label htmlFor="jobTitle">Job Title</label>
              <input id="jobTitle" type="text" {...register('jobTitle')} />
              {errors.jobTitle && (
                <span className="error">{errors.jobTitle.message}</span>
              )}
            </div>
            <div className="field">
              <label htmlFor="company">Company</label>
              <input id="company" type="text" {...register('company')} />
              {errors.company && (
                <span className="error">{errors.company.message}</span>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="startDate">Start Date</label>
              <input id="startDate" type="date" {...register('startDate')} />
              {errors.startDate && (
                <span className="error">{errors.startDate.message}</span>
              )}
            </div>

            {isSelfEmployed && (
              <div className="field">
                <label htmlFor="businessName">Business Name</label>
                <input id="businessName" type="text" {...register('businessName')} />
                {errors.businessName && (
                  <span className="error">{errors.businessName.message}</span>
                )}
              </div>
            )}
          </div>
        </>
      )}

      <FormNavigation currentStep={2} totalSteps={6} onBack={onBack} />
    </form>
  )
}

export default Employment
